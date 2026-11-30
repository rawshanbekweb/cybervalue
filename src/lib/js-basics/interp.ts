// A small JavaScript interpreter for the JavaScript lab. It parses the
// student's code with acorn and walks the tree itself, so nothing is handed
// to eval and the code reaches no browser API. Every step is recorded (line,
// call stack with its variables, console output) so the lab can play the
// run back slowly: values appearing in memory, frames pushed and popped.
//
// It covers the beginner course: let/const/var, numbers, strings, booleans,
// arrays and plain objects, operators, template literals, if/else, loops,
// function declarations and expressions, arrow functions, parameters with
// defaults, return, closures, recursion and a handful of built-ins.
import {
  parse,
  type ArrowFunctionExpression,
  type BlockStatement,
  type Expression,
  type FunctionDeclaration,
  type FunctionExpression,
  type Node,
  type Pattern,
  type Program,
  type SpreadElement,
  type Statement,
  type VariableDeclaration,
} from "acorn";

export type FnNode =
  FunctionDeclaration | FunctionExpression | ArrowFunctionExpression;

/** A function written by the student, with the scope it was created in. */
export class Fn {
  constructor(
    public name: string,
    public node: FnNode,
    public env: Env,
  ) {}
}

/** A built-in function such as console.log or array.push. */
export class Builtin {
  constructor(
    public name: string,
    public call: (args: Val[], it: Interp) => Val,
  ) {}
}

/** A plain object made by the student: no prototype, own keys only. */
export type Obj = { [key: string]: Val };

export type Val =
  undefined | null | boolean | number | string | Val[] | Obj | Fn | Builtin;

type Kind = "let" | "const" | "var" | "param" | "function";
type Binding = { value: Val; kind: Kind; ready: boolean };

export class Env {
  vars = new Map<string, Binding>();
  constructor(
    public parent: Env | null,
    public frame: Frame,
  ) {}
}

type Frame = {
  id: number;
  name: string;
  scopes: Env[];
  done?: boolean;
  returning?: Val;
};

export type VarView = { name: string; value: string; kind: Kind };
export type FrameView = {
  id: number;
  name: string;
  vars: VarView[];
  returning?: string;
};
export type StepEvent = "line" | "test" | "call" | "return" | "error";
export type Step = {
  line: number;
  event: StepEvent;
  /** Code-like detail: the call, the returned value or the test result. */
  detail?: string;
  frames: FrameView[];
  output: string[];
};

export type ErrorKind =
  | "SyntaxError"
  | "ReferenceError"
  | "TypeError"
  | "RangeError"
  | "StepLimit"
  | "Unsupported";

export type RunError = { kind: ErrorKind; message: string; line: number };

export type RunResult = {
  steps: Step[];
  output: string[];
  error?: RunError;
  ast?: Program;
};

export const MAX_STEPS = 3000;
const MAX_DEPTH = 60;

class JsError extends Error {
  constructor(
    public kind: ErrorKind,
    message: string,
    public line: number,
  ) {
    super(message);
  }
}
class BreakSignal {}
class ContinueSignal {}
class ReturnSignal {
  constructor(public value: Val) {}
}

const isObj = (v: Val): v is Obj =>
  typeof v === "object" &&
  v !== null &&
  !Array.isArray(v) &&
  !(v instanceof Fn) &&
  !(v instanceof Builtin);
const isCallable = (v: Val): v is Fn | Builtin =>
  v instanceof Fn || v instanceof Builtin;
const own = (o: object, k: string) =>
  Object.prototype.hasOwnProperty.call(o, k);

/** How console.log shows a value: top-level strings bare, the rest as code. */
export function show(v: Val, nested = false, seen = new Set<object>()): string {
  if (typeof v === "string") return nested ? JSON.stringify(v) : v;
  if (v === undefined) return "undefined";
  if (v === null) return "null";
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (v instanceof Fn)
    return v.node.type === "ArrowFunctionExpression"
      ? `${v.name || "ƒ"} () => …`
      : `ƒ ${v.name || "anonymous"}()`;
  if (v instanceof Builtin) return `ƒ ${v.name}() { [native code] }`;
  if (seen.has(v)) return "[Circular]";
  seen.add(v);
  const out = Array.isArray(v)
    ? `[${v.map((x) => show(x, true, seen)).join(", ")}]`
    : `{${Object.keys(v)
        .map((k) => `${k}: ${show(v[k], true, seen)}`)
        .join(", ")}}`;
  seen.delete(v);
  return out === "{}" ? "{}" : out.replace(/^\{(.+)\}$/, "{ $1 }");
}

/** String(v) the way JavaScript converts a value to text. */
export function toStr(v: Val): string {
  if (Array.isArray(v))
    return v.map((x) => (x == null ? "" : toStr(x))).join(",");
  if (isObj(v)) return "[object Object]";
  if (v instanceof Fn || v instanceof Builtin) return show(v);
  return String(v);
}

const prim = (v: Val) => (v === null || typeof v !== "object" ? v : toStr(v));

const typeOf = (v: Val) =>
  isCallable(v) ? "function" : v === null ? "object" : typeof v;

export class Interp {
  steps: Step[] = [];
  output: string[] = [];
  private frames: Frame[] = [];
  private nextId = 0;
  private line = 1;
  global: Env;

  constructor() {
    const frame: Frame = { id: this.nextId++, name: "Global", scopes: [] };
    this.global = new Env(null, frame);
    frame.scopes.push(this.global);
    this.frames.push(frame);
  }

  // --- recording ---------------------------------------------------------
  view(): FrameView[] {
    return this.frames.map((f) => ({
      id: f.id,
      name: f.name,
      vars: f.scopes.flatMap((env) =>
        [...env.vars].flatMap(([name, b]) =>
          b.ready ? [{ name, value: show(b.value, true), kind: b.kind }] : [],
        ),
      ),
      ...(f.done ? { returning: show(f.returning, true) } : {}),
    }));
  }

  record(line: number, event: StepEvent, detail?: string) {
    if (this.steps.length >= MAX_STEPS)
      throw new JsError("StepLimit", `More than ${MAX_STEPS} steps`, line);
    this.steps.push({
      line,
      event,
      ...(detail !== undefined ? { detail } : {}),
      frames: this.view(),
      output: [...this.output],
    });
  }

  /** The call stack at the moment an error was raised. */
  errorFrames: FrameView[] | null = null;

  fail(kind: ErrorKind, message: string, node?: Node): never {
    this.errorFrames ??= this.view();
    throw new JsError(kind, message, node?.loc?.start.line ?? this.line);
  }

  // --- scopes ------------------------------------------------------------
  private lookup(env: Env, name: string): Binding | undefined {
    for (let e: Env | null = env; e; e = e.parent) {
      const b = e.vars.get(name);
      if (b) return b;
    }
    return undefined;
  }

  private read(env: Env, name: string, node: Node): Val {
    const b = this.lookup(env, name);
    if (b) {
      if (!b.ready)
        this.fail(
          "ReferenceError",
          `Cannot access '${name}' before initialization`,
          node,
        );
      return b.value;
    }
    const g = GLOBALS[name];
    if (g !== undefined) return g;
    if (name === "undefined") return undefined;
    if (name === "NaN") return NaN;
    if (name === "Infinity") return Infinity;
    return this.fail("ReferenceError", `${name} is not defined`, node);
  }

  private write(env: Env, name: string, value: Val, node: Node) {
    const b = this.lookup(env, name);
    if (!b) this.fail("ReferenceError", `${name} is not defined`, node);
    if (!b.ready)
      this.fail(
        "ReferenceError",
        `Cannot access '${name}' before initialization`,
        node,
      );
    if (b.kind === "const")
      this.fail("TypeError", "Assignment to constant variable.", node);
    b.value = value;
  }

  private declare(env: Env, name: string, kind: Kind, value: Val, node: Node) {
    const b = env.vars.get(name);
    if (b && b.ready && kind !== "var" && kind !== "function")
      this.fail(
        "SyntaxError",
        `Identifier '${name}' has already been declared`,
        node,
      );
    env.vars.set(name, { value, kind, ready: true });
  }

  /** Function declarations and var are known before the code runs; let and
   * const exist but can't be read yet (the temporal dead zone). */
  private hoist(body: Statement[], env: Env, fnScope: boolean) {
    for (const s of body) {
      if (s.type === "FunctionDeclaration" && s.id)
        env.vars.set(s.id.name, {
          value: new Fn(s.id.name, s, env),
          kind: "function",
          ready: true,
        });
      if (s.type === "VariableDeclaration" && s.kind !== "var")
        for (const d of s.declarations)
          if (d.id.type === "Identifier" && !env.vars.has(d.id.name))
            env.vars.set(d.id.name, {
              value: undefined,
              kind: s.kind as Kind,
              ready: false,
            });
    }
    if (fnScope)
      for (const name of varNames(body))
        if (!env.vars.has(name))
          env.vars.set(name, { value: undefined, kind: "var", ready: true });
  }

  private functionScope(env: Env): Env {
    let e = env;
    while (e.parent && e.parent.frame === env.frame) e = e.parent;
    return e;
  }

  // --- statements --------------------------------------------------------
  run(program: Program) {
    this.hoist(program.body as Statement[], this.global, true);
    this.block(program.body as Statement[], this.global);
  }

  private block(body: Statement[], env: Env) {
    for (const s of body) this.exec(s, env);
  }

  private inBlock(body: Statement[], parent: Env, fn: (env: Env) => void) {
    const env = new Env(parent, parent.frame);
    this.hoist(body, env, false);
    parent.frame.scopes.push(env);
    try {
      fn(env);
    } finally {
      parent.frame.scopes.pop();
    }
  }

  private exec(s: Statement, env: Env): void {
    this.line = s.loc?.start.line ?? this.line;
    const line = this.line;
    switch (s.type) {
      case "VariableDeclaration":
        this.varDecl(s, env);
        this.record(line, "line");
        return;
      case "ExpressionStatement":
        this.eval(s.expression, env);
        this.record(line, "line");
        return;
      case "FunctionDeclaration":
        return; // hoisted
      case "EmptyStatement":
        return;
      case "BlockStatement":
        this.inBlock(s.body, env, (inner) => this.block(s.body, inner));
        return;
      case "IfStatement": {
        const ok = !!this.eval(s.test, env);
        this.record(line, "test", String(ok));
        if (ok) this.exec(s.consequent, env);
        else if (s.alternate) this.exec(s.alternate, env);
        return;
      }
      case "WhileStatement":
        for (;;) {
          this.line = line;
          const ok = !!this.eval(s.test, env);
          this.record(line, "test", String(ok));
          if (!ok) return;
          try {
            this.exec(s.body, env);
          } catch (e) {
            if (e instanceof BreakSignal) return;
            if (!(e instanceof ContinueSignal)) throw e;
          }
        }
      case "DoWhileStatement":
        for (;;) {
          try {
            this.exec(s.body, env);
          } catch (e) {
            if (e instanceof BreakSignal) return;
            if (!(e instanceof ContinueSignal)) throw e;
          }
          this.line = line;
          const ok = !!this.eval(s.test, env);
          this.record(line, "test", String(ok));
          if (!ok) return;
        }
      case "ForStatement":
        this.inBlock([], env, (loop) => {
          if (s.init)
            if (s.init.type === "VariableDeclaration")
              this.varDecl(s.init, loop);
            else this.eval(s.init, loop);
          for (;;) {
            this.line = line;
            const ok = s.test ? !!this.eval(s.test, loop) : true;
            this.record(line, "test", String(ok));
            if (!ok) return;
            try {
              this.exec(s.body, loop);
            } catch (e) {
              if (e instanceof BreakSignal) return;
              if (!(e instanceof ContinueSignal)) throw e;
            }
            this.line = line;
            if (s.update) this.eval(s.update, loop);
          }
        });
        return;
      case "ForOfStatement": {
        const list = this.eval(s.right, env);
        const items =
          typeof list === "string"
            ? [...list]
            : Array.isArray(list)
              ? [...list]
              : this.fail(
                  "TypeError",
                  `${show(list, true)} is not iterable`,
                  s.right,
                );
        for (const item of items) {
          let stop = false;
          this.inBlock([], env, (loop) => {
            const left = s.left;
            if (left.type === "VariableDeclaration") {
              const id = left.declarations[0].id;
              if (id.type !== "Identifier")
                this.fail("Unsupported", "Destructuring", id);
              this.declare(loop, id.name, left.kind as Kind, item, left);
            } else if (left.type === "Identifier") {
              this.write(loop, left.name, item, left);
            } else this.fail("Unsupported", left.type, left);
            this.record(line, "test", show(item, true));
            try {
              this.exec(s.body, loop);
            } catch (e) {
              if (e instanceof BreakSignal) stop = true;
              else if (!(e instanceof ContinueSignal)) throw e;
            }
          });
          if (stop) break;
        }
        return;
      }
      case "BreakStatement":
        this.record(line, "line");
        throw new BreakSignal();
      case "ContinueStatement":
        this.record(line, "line");
        throw new ContinueSignal();
      case "ReturnStatement": {
        const value = s.argument ? this.eval(s.argument, env) : undefined;
        this.line = line;
        throw new ReturnSignal(value);
      }
      case "ThrowStatement":
        return this.fail("Unsupported", "throw", s);
      default:
        return this.fail("Unsupported", s.type, s);
    }
  }

  private varDecl(s: VariableDeclaration, env: Env) {
    if (s.kind !== "var" && s.kind !== "let" && s.kind !== "const")
      this.fail("Unsupported", s.kind, s);
    for (const d of s.declarations) {
      if (d.id.type !== "Identifier")
        this.fail("Unsupported", "Destructuring", d.id);
      const name = d.id.name;
      if (s.kind === "const" && !d.init)
        this.fail("SyntaxError", "Missing initializer in const declaration", d);
      const value = d.init ? this.eval(d.init, env, name) : undefined;
      if (s.kind === "var") {
        const scope = this.functionScope(env);
        if (d.init || !scope.vars.has(name))
          scope.vars.set(name, { value, kind: "var", ready: true });
      } else {
        const b = env.vars.get(name);
        if (b && b.ready)
          this.fail(
            "SyntaxError",
            `Identifier '${name}' has already been declared`,
            d,
          );
        env.vars.set(name, { value, kind: s.kind as Kind, ready: true });
      }
    }
  }

  // --- expressions -------------------------------------------------------
  eval(e: Expression | SpreadElement | Pattern, env: Env, nameHint = ""): Val {
    switch (e.type) {
      case "Literal":
        if ("regex" in e && e.regex)
          return this.fail("Unsupported", "Regular expressions", e);
        if (typeof e.value === "bigint")
          return this.fail("Unsupported", "BigInt", e);
        return e.value as Val;
      case "Identifier":
        return this.read(env, e.name, e);
      case "TemplateLiteral": {
        let out = "";
        e.quasis.forEach((q, i) => {
          out += q.value.cooked ?? "";
          if (i < e.expressions.length)
            out += toStr(this.eval(e.expressions[i], env));
        });
        return out;
      }
      case "ArrayExpression": {
        const out: Val[] = [];
        for (const el of e.elements) {
          if (!el) out.push(undefined);
          else if (el.type === "SpreadElement") {
            const v = this.eval(el.argument, env);
            if (!Array.isArray(v))
              this.fail("TypeError", `${show(v, true)} is not iterable`, el);
            out.push(...v);
          } else out.push(this.eval(el, env));
        }
        return out;
      }
      case "ObjectExpression": {
        const out: Obj = Object.create(null);
        for (const p of e.properties) {
          if (p.type !== "Property")
            this.fail("Unsupported", "Object spread", p);
          const key = p.computed
            ? toStr(this.eval(p.key as Expression, env))
            : p.key.type === "Identifier"
              ? p.key.name
              : String((p.key as { value: unknown }).value);
          if (key === "__proto__") this.fail("Unsupported", "__proto__", p);
          out[key] = this.eval(p.value as Expression, env, key);
        }
        return out;
      }
      case "FunctionExpression":
      case "ArrowFunctionExpression":
        return new Fn(e.id?.name ?? nameHint, e, env);
      case "UnaryExpression": {
        if (e.operator === "typeof" && e.argument.type === "Identifier") {
          const b = this.lookup(env, e.argument.name);
          if (!b && GLOBALS[e.argument.name] === undefined) return "undefined";
        }
        const v = this.eval(e.argument, env);
        switch (e.operator) {
          case "typeof":
            return typeOf(v);
          case "!":
            return !v;
          case "-":
            return -(prim(v) as number);
          case "+":
            return +(prim(v) as number);
          default:
            return this.fail("Unsupported", e.operator, e);
        }
      }
      case "BinaryExpression": {
        if (e.left.type === "PrivateIdentifier")
          return this.fail("Unsupported", "#private", e);
        const a = this.eval(e.left, env);
        const b = this.eval(e.right, env);
        return this.binary(e.operator, a, b, e);
      }
      case "LogicalExpression": {
        const a = this.eval(e.left, env);
        if (e.operator === "&&") return a ? this.eval(e.right, env) : a;
        if (e.operator === "||") return a ? a : this.eval(e.right, env);
        return a ?? this.eval(e.right, env);
      }
      case "ConditionalExpression":
        return this.eval(e.test, env)
          ? this.eval(e.consequent, env)
          : this.eval(e.alternate, env);
      case "AssignmentExpression": {
        const op = e.operator;
        const value =
          op === "="
            ? this.eval(
                e.right,
                env,
                e.left.type === "Identifier" ? e.left.name : "",
              )
            : this.binary(
                op.slice(0, -1),
                this.eval(e.left as Expression, env),
                this.eval(e.right, env),
                e,
              );
        this.assign(e.left, value, env);
        return value;
      }
      case "UpdateExpression": {
        const old = Number(prim(this.eval(e.argument, env)));
        const next = e.operator === "++" ? old + 1 : old - 1;
        this.assign(e.argument, next, env);
        return e.prefix ? next : old;
      }
      case "MemberExpression": {
        if (e.object.type === "Super")
          return this.fail("Unsupported", "super", e);
        const obj = this.eval(e.object, env);
        return this.member(obj, this.key(e, env), e);
      }
      case "CallExpression":
        return this.callExpr(e, env);
      case "SequenceExpression": {
        let v: Val;
        for (const x of e.expressions) v = this.eval(x, env);
        return v;
      }
      case "ThisExpression":
        return this.fail("Unsupported", "this", e);
      default:
        return this.fail("Unsupported", e.type, e);
    }
  }

  private key(
    e: Extract<Expression, { type: "MemberExpression" }>,
    env: Env,
  ): string {
    if (!e.computed) {
      if (e.property.type !== "Identifier")
        this.fail("Unsupported", e.property.type, e);
      return e.property.name;
    }
    const k = this.eval(e.property as Expression, env);
    return typeof k === "number" ? String(k) : toStr(k);
  }

  private binary(op: string, a: Val, b: Val, node: Node): Val {
    const x = prim(a) as never;
    const y = prim(b) as never;
    switch (op) {
      case "+":
        return (x as number) + (y as number);
      case "-":
        return x - y;
      case "*":
        return x * y;
      case "/":
        return x / y;
      case "%":
        return x % y;
      case "**":
        return (x as number) ** (y as number);
      case "===":
        return a === b;
      case "!==":
        return a !== b;
      case "==":
        return typeof a === "object" && typeof b === "object"
          ? a === b
          : x == y;
      case "!=":
        return typeof a === "object" && typeof b === "object"
          ? a !== b
          : x != y;
      case "<":
        return x < y;
      case ">":
        return x > y;
      case "<=":
        return x <= y;
      case ">=":
        return x >= y;
      case "in":
        if (Array.isArray(b) || isObj(b)) return own(b, toStr(a));
        return this.fail("TypeError", "Cannot use 'in' operator here", node);
      default:
        return this.fail("Unsupported", op, node);
    }
  }

  private assign(target: Pattern | Expression, value: Val, env: Env) {
    if (target.type === "Identifier")
      return this.write(env, target.name, value, target);
    if (target.type === "MemberExpression" && target.object.type !== "Super") {
      const obj = this.eval(target.object, env);
      const k = this.key(target, env);
      if (k === "__proto__" || k === "constructor" || k === "prototype")
        this.fail("Unsupported", k, target);
      if (Array.isArray(obj)) {
        if (k === "length") obj.length = Number(value);
        else if (/^\d+$/.test(k)) obj[Number(k)] = value;
        else this.fail("Unsupported", `array.${k}`, target);
        return;
      }
      if (isObj(obj)) {
        obj[k] = value;
        return;
      }
      if (obj === null || obj === undefined)
        this.fail(
          "TypeError",
          `Cannot set properties of ${obj} (setting '${k}')`,
          target,
        );
      return; // writes to primitives are ignored, as in JavaScript
    }
    this.fail("Unsupported", target.type, target);
  }

  member(obj: Val, k: string, node: Node): Val {
    if (obj === null || obj === undefined)
      this.fail(
        "TypeError",
        `Cannot read properties of ${obj} (reading '${k}')`,
        node,
      );
    if (Array.isArray(obj)) {
      if (k === "length") return obj.length;
      if (/^\d+$/.test(k)) return obj[Number(k)];
      return arrayMethod(obj, k) ?? undefined;
    }
    if (typeof obj === "string") {
      if (k === "length") return obj.length;
      if (/^\d+$/.test(k)) return obj[Number(k)];
      return stringMethod(obj, k) ?? undefined;
    }
    if (typeof obj === "number") return numberMethod(obj, k) ?? undefined;
    if (isObj(obj)) return own(obj, k) ? obj[k] : undefined;
    if (obj instanceof Builtin || obj instanceof Fn) {
      if (k === "name") return obj.name;
      return undefined;
    }
    return undefined;
  }

  private args(list: (Expression | SpreadElement)[], env: Env): Val[] {
    const out: Val[] = [];
    for (const a of list) {
      if (a.type === "SpreadElement") {
        const v = this.eval(a.argument, env);
        if (!Array.isArray(v))
          this.fail("TypeError", `${show(v, true)} is not iterable`, a);
        out.push(...v);
      } else out.push(this.eval(a, env));
    }
    return out;
  }

  private callExpr(
    e: Extract<Expression, { type: "CallExpression" }>,
    env: Env,
  ): Val {
    let fn: Val;
    let label: string;
    if (
      e.callee.type === "MemberExpression" &&
      e.callee.object.type !== "Super"
    ) {
      const obj = this.eval(e.callee.object, env);
      const k = this.key(e.callee, env);
      fn = this.member(obj, k, e.callee);
      label = `${src(e.callee.object)}.${k}`;
    } else if (e.callee.type === "Super") {
      return this.fail("Unsupported", "super", e);
    } else {
      fn = this.eval(e.callee, env);
      label = src(e.callee);
    }
    const args = this.args(e.arguments, env);
    if (!isCallable(fn))
      this.fail("TypeError", `${label} is not a function`, e);
    this.line = e.loc?.start.line ?? this.line;
    return this.call(fn, args);
  }

  /** Calls a function: built-ins directly, the student's own on a new frame. */
  call(fn: Fn | Builtin, args: Val[]): Val {
    if (fn instanceof Builtin) return fn.call(args, this);
    if (this.frames.length > MAX_DEPTH)
      this.fail("RangeError", "Maximum call stack size exceeded");
    const callLine = this.line;
    const node = fn.node;
    const frame: Frame = {
      id: this.nextId++,
      name: fn.name || "anonymous",
      scopes: [],
    };
    const local = new Env(fn.env, frame);
    frame.scopes.push(local);
    this.frames.push(frame);
    try {
      node.params.forEach((p, i) => {
        let target: Pattern = p;
        let value = args[i];
        if (p.type === "AssignmentPattern") {
          target = p.left;
          if (value === undefined) value = this.eval(p.right, local);
        }
        if (target.type === "RestElement") {
          target = target.argument;
          value = args.slice(i);
        }
        if (target.type !== "Identifier")
          this.fail("Unsupported", "Destructuring", target);
        local.vars.set(target.name, { value, kind: "param", ready: true });
      });
      const head = `${frame.name}(${args.map((a) => show(a, true)).join(", ")})`;
      const bodyLine = node.loc?.start.line ?? callLine;
      this.record(bodyLine, "call", head);
      let value: Val;
      if (node.body.type !== "BlockStatement") {
        value = this.eval(node.body, local);
        this.line = node.body.loc?.start.line ?? bodyLine;
      } else {
        const body = (node.body as BlockStatement).body;
        this.hoist(body, local, true);
        try {
          this.block(body, local);
          this.line = node.body.loc?.end.line ?? bodyLine;
        } catch (signal) {
          if (!(signal instanceof ReturnSignal)) throw signal;
          value = signal.value;
        }
      }
      frame.returning = value;
      frame.done = true;
      this.record(this.line, "return", show(value, true));
      return value;
    } finally {
      this.frames.pop();
      this.line = callLine;
    }
  }
}

/** Names declared with var in a function body, not in nested functions. */
function varNames(body: Node[]): string[] {
  const out: string[] = [];
  const visit = (n: unknown) => {
    if (!n || typeof n !== "object") return;
    const node = n as Node & Record<string, unknown>;
    if (
      node.type === "FunctionDeclaration" ||
      node.type === "FunctionExpression" ||
      node.type === "ArrowFunctionExpression"
    )
      return;
    if (node.type === "VariableDeclaration" && node.kind === "var")
      for (const d of (node as unknown as VariableDeclaration).declarations)
        if (d.id.type === "Identifier") out.push(d.id.name);
    for (const key of Object.keys(node)) {
      if (key === "loc") continue;
      const v = node[key];
      if (Array.isArray(v)) v.forEach(visit);
      else if (v && typeof v === "object" && "type" in (v as object)) visit(v);
    }
  };
  body.forEach(visit);
  return out;
}

/** A short source-like name for a callee, for error messages. */
function src(e: Node): string {
  const n = e as Node & Record<string, unknown>;
  if (n.type === "Identifier") return String(n.name);
  if (n.type === "MemberExpression") {
    const m = e as Extract<Expression, { type: "MemberExpression" }>;
    const prop =
      m.property.type === "Identifier" && !m.computed ? m.property.name : "[…]";
    return `${src(m.object)}.${prop}`;
  }
  return "expression";
}

// --- built-ins ---------------------------------------------------------------
const num = (v: Val) => Number(prim(v));
const fn = (name: string, call: (args: Val[], it: Interp) => Val) =>
  new Builtin(name, call);

const callback = (it: Interp, f: Val, name: string): Fn | Builtin => {
  if (!isCallable(f))
    it.fail("TypeError", `${show(f, true)} is not a function (${name})`);
  return f;
};

const MATH: Obj = Object.assign(Object.create(null), {
  PI: Math.PI,
  round: fn("round", ([x]) => Math.round(num(x))),
  floor: fn("floor", ([x]) => Math.floor(num(x))),
  ceil: fn("ceil", ([x]) => Math.ceil(num(x))),
  abs: fn("abs", ([x]) => Math.abs(num(x))),
  sqrt: fn("sqrt", ([x]) => Math.sqrt(num(x))),
  max: fn("max", (a) => Math.max(...a.map(num))),
  min: fn("min", (a) => Math.min(...a.map(num))),
  pow: fn("pow", ([x, y]) => Math.pow(num(x), num(y))),
  random: fn("random", () => Math.random()),
});

const CONSOLE: Obj = Object.assign(Object.create(null), {
  log: fn("log", (args, it) => {
    it.output.push(args.map((a) => show(a)).join(" "));
    return undefined;
  }),
});

const GLOBALS: Record<string, Val> = {
  console: CONSOLE,
  Math: MATH,
  Number: fn("Number", ([x]) => Number(prim(x))),
  String: fn("String", ([x]) => toStr(x)),
  Boolean: fn("Boolean", ([x]) => !!x),
  parseInt: fn("parseInt", ([x, r]) =>
    parseInt(toStr(x), r === undefined ? undefined : num(r)),
  ),
  parseFloat: fn("parseFloat", ([x]) => parseFloat(toStr(x))),
  isNaN: fn("isNaN", ([x]) => isNaN(num(x))),
};

function arrayMethod(arr: Val[], k: string): Builtin | undefined {
  switch (k) {
    case "push":
      return fn("push", (a) => arr.push(...a));
    case "pop":
      return fn("pop", () => arr.pop());
    case "shift":
      return fn("shift", () => arr.shift());
    case "unshift":
      return fn("unshift", (a) => arr.unshift(...a));
    case "includes":
      return fn("includes", ([x]) => arr.includes(x));
    case "indexOf":
      return fn("indexOf", ([x]) => arr.indexOf(x));
    case "join":
      return fn("join", ([sep]) =>
        arr
          .map((x) => (x == null ? "" : toStr(x)))
          .join(sep === undefined ? "," : toStr(sep)),
      );
    case "slice":
      return fn("slice", ([s, e]) =>
        arr.slice(
          s === undefined ? undefined : num(s),
          e === undefined ? undefined : num(e),
        ),
      );
    case "reverse":
      return fn("reverse", () => arr.reverse());
    case "forEach":
      return fn("forEach", ([f], it) => {
        const cb = callback(it, f, "forEach");
        arr.forEach((x, i) => it.call(cb, [x, i]));
        return undefined;
      });
    case "map":
      return fn("map", ([f], it) => {
        const cb = callback(it, f, "map");
        return arr.map((x, i) => it.call(cb, [x, i]));
      });
    case "filter":
      return fn("filter", ([f], it) => {
        const cb = callback(it, f, "filter");
        return arr.filter((x, i) => !!it.call(cb, [x, i]));
      });
    case "find":
      return fn("find", ([f], it) => {
        const cb = callback(it, f, "find");
        return arr.find((x, i) => !!it.call(cb, [x, i]));
      });
    case "some":
      return fn("some", ([f], it) => {
        const cb = callback(it, f, "some");
        return arr.some((x, i) => !!it.call(cb, [x, i]));
      });
    case "every":
      return fn("every", ([f], it) => {
        const cb = callback(it, f, "every");
        return arr.every((x, i) => !!it.call(cb, [x, i]));
      });
    case "reduce":
      return fn("reduce", (a, it) => {
        const cb = callback(it, a[0], "reduce");
        if (a.length > 1)
          return arr.reduce<Val>((acc, x, i) => it.call(cb, [acc, x, i]), a[1]);
        if (!arr.length)
          it.fail("TypeError", "Reduce of empty array with no initial value");
        return arr.reduce((acc, x, i) => it.call(cb, [acc, x, i]));
      });
    default:
      return undefined;
  }
}

function stringMethod(s: string, k: string): Builtin | undefined {
  switch (k) {
    case "toUpperCase":
      return fn("toUpperCase", () => s.toUpperCase());
    case "toLowerCase":
      return fn("toLowerCase", () => s.toLowerCase());
    case "trim":
      return fn("trim", () => s.trim());
    case "includes":
      return fn("includes", ([x]) => s.includes(toStr(x)));
    case "startsWith":
      return fn("startsWith", ([x]) => s.startsWith(toStr(x)));
    case "endsWith":
      return fn("endsWith", ([x]) => s.endsWith(toStr(x)));
    case "indexOf":
      return fn("indexOf", ([x]) => s.indexOf(toStr(x)));
    case "slice":
      return fn("slice", ([a, b]) =>
        s.slice(
          a === undefined ? undefined : num(a),
          b === undefined ? undefined : num(b),
        ),
      );
    case "split":
      return fn("split", ([sep]) =>
        sep === undefined ? [s] : s.split(toStr(sep)),
      );
    case "repeat":
      return fn("repeat", ([n]) => {
        const times = num(n);
        return times >= 0 && times <= 1000 ? s.repeat(times) : "";
      });
    case "padStart":
      return fn("padStart", ([n, p]) =>
        s.padStart(Math.min(num(n), 1000), p === undefined ? " " : toStr(p)),
      );
    case "at":
      return fn("at", ([i]) => s.at(num(i)));
    default:
      return undefined;
  }
}

function numberMethod(n: number, k: string): Builtin | undefined {
  if (k === "toFixed")
    return fn("toFixed", ([d]) =>
      n.toFixed(Math.min(20, Math.max(0, d === undefined ? 0 : num(d)))),
    );
  if (k === "toString") return fn("toString", () => String(n));
  return undefined;
}

/** Parses and runs the code, recording every step. Never throws. */
export function runJs(code: string): RunResult {
  let ast: Program;
  try {
    ast = parse(code, {
      ecmaVersion: 2022,
      sourceType: "script",
      locations: true,
    });
  } catch (e) {
    const err = e as { message: string; loc?: { line: number } };
    return {
      steps: [],
      output: [],
      error: {
        kind: "SyntaxError",
        message: err.message.replace(/\s*\(\d+:\d+\)$/, ""),
        line: err.loc?.line ?? 1,
      },
    };
  }
  const it = new Interp();
  try {
    it.run(ast);
    it.record(Math.max(1, code.split("\n").length), "line", "end");
    return { steps: it.steps, output: it.output, ast };
  } catch (e) {
    if (e instanceof JsError) {
      const error = { kind: e.kind, message: e.message, line: e.line };
      if (e.kind !== "StepLimit")
        it.steps.push({
          line: e.line,
          event: "error",
          detail: `${e.kind}: ${e.message}`,
          frames: it.errorFrames ?? [{ id: 0, name: "Global", vars: [] }],
          output: [...it.output],
        });
      return { steps: it.steps, output: it.output, error, ast };
    }
    if (e instanceof BreakSignal || e instanceof ContinueSignal)
      return {
        steps: it.steps,
        output: it.output,
        error: {
          kind: "SyntaxError",
          message: "Illegal break or continue",
          line: 1,
        },
        ast,
      };
    if (e instanceof ReturnSignal)
      return {
        steps: it.steps,
        output: it.output,
        error: {
          kind: "SyntaxError",
          message: "Illegal return statement",
          line: 1,
        },
        ast,
      };
    // A real engine error (e.g. too deep native recursion): report it plainly.
    return {
      steps: it.steps,
      output: it.output,
      error: {
        kind: "RangeError",
        message: String((e as Error).message),
        line: 1,
      },
      ast,
    };
  }
}

// --- helpers for lesson goals -------------------------------------------------
/** Every node in the program, depth first. */
export function nodes(ast: Program | undefined): Node[] {
  const out: Node[] = [];
  const visit = (n: unknown) => {
    if (!n || typeof n !== "object") return;
    const node = n as Node & Record<string, unknown>;
    if (typeof node.type !== "string") return;
    out.push(node);
    for (const key of Object.keys(node)) {
      if (key === "loc") continue;
      const v = node[key];
      if (Array.isArray(v)) v.forEach(visit);
      else if (v && typeof v === "object") visit(v);
    }
  };
  visit(ast);
  return out;
}
