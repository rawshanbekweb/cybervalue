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

/** One cell of an array as drawn: a value, or a row for a nested array. */
export type Cell = string | string[];
/** An array in memory at one step: every variable name that points at it. */
export type ArrView = { id: number; names: string[]; items: Cell[] };
export type OpKind =
  | "read"
  | "write"
  | "push"
  | "pop"
  | "shift"
  | "unshift"
  | "splice"
  | "sort"
  | "reverse"
  | "fill"
  | "length"
  | "visit";
/** What the step did to an array, for the animation. */
export type ArrOp = {
  id: number;
  kind: OpKind;
  index?: number;
  /** Items added (push, unshift, splice) or removed (splice). */
  count?: number;
  added?: number;
  /** The method whose callback is visiting an item (map, filter, …). */
  method?: string;
  /** For a row inside a 2D array: the box within that row. */
  inner?: number;
  /** The value taken out (pop, shift), shown leaving the array. */
  value?: string;
};

export type Step = {
  line: number;
  event: StepEvent;
  /** Code-like detail: the call, the returned value or the test result. */
  detail?: string;
  frames: FrameView[];
  output: string[];
  /** Only when array tracking is on: the arrays in memory and what changed. */
  arrays?: ArrView[];
  ops?: ArrOp[];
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
  /** The code that ran, so lesson goals can run hidden tests against it. */
  code?: string;
  steps: Step[];
  output: string[];
  error?: RunError;
  ast?: Program;
};

export const MAX_STEPS = 3000;
const MAX_DEPTH = 60;
/** The longest string or array a program may build (guards memory). */
const MAX_SIZE = 100_000;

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
/** How many values one show() or toStr() call may visit before it gives up. */
const SHOW_BUDGET = 5000;

export function show(
  v: Val,
  nested = false,
  seen = new Set<object>(),
  budget = { left: SHOW_BUDGET },
): string {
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
  // Arrays that share rows can be exponentially large when written out.
  if (--budget.left < 0) return "…";
  seen.add(v);
  const out = Array.isArray(v)
    ? `[${v.map((x) => show(x, true, seen, budget)).join(", ")}]`
    : `{${Object.keys(v)
        .map((k) => `${k}: ${show(v[k], true, seen, budget)}`)
        .join(", ")}}`;
  seen.delete(v);
  return out === "{}" ? "{}" : out.replace(/^\{(.+)\}$/, "{ $1 }");
}

/** String(v) the way JavaScript converts a value to text. */
export function toStr(v: Val, budget = { left: SHOW_BUDGET }): string {
  if (Array.isArray(v)) {
    if (--budget.left < 0) return "…";
    return v.map((x) => (x == null ? "" : toStr(x, budget))).join(",");
  }
  if (isObj(v)) return "[object Object]";
  if (v instanceof Fn || v instanceof Builtin) return show(v);
  return String(v);
}

const prim = (v: Val) => (v === null || typeof v !== "object" ? v : toStr(v));

/** A string or array past MAX_SIZE throws, as an engine runs out of memory. */
function capped<T>(v: T, node?: Node): T {
  if ((typeof v === "string" || Array.isArray(v)) && v.length > MAX_SIZE)
    throw new JsError(
      "RangeError",
      typeof v === "string" ? "Invalid string length" : "Invalid array length",
      node?.loc?.start.line ?? 1,
    );
  return v;
}

const typeOf = (v: Val) =>
  isCallable(v) ? "function" : v === null ? "object" : typeof v;

export class Interp {
  steps: Step[] = [];
  output: string[] = [];
  private frames: Frame[] = [];
  private nextId = 0;
  private line = 1;
  global: Env;
  /** Record array snapshots and operations on every step (the arrays lab). */
  track = false;
  /** Only count steps, keep no snapshots: for grading on the server. */
  quiet = false;
  private counted = 0;
  private arrIds = new WeakMap<Val[], number>();
  private nextArr = 1;
  private pendingOps: (Omit<ArrOp, "id"> & { arr: Val[] })[] = [];
  /** Arrays a method is building right now (map, filter), with a label. */
  private building = new Map<Val[], string>();

  /** Shows `out` while `fill` builds it, labelled like `map(…) →`. */
  build<T>(out: Val[], label: string, fill: () => T): T {
    if (!this.track) return fill();
    this.building.set(out, label);
    try {
      return fill();
    } finally {
      this.building.delete(out);
    }
  }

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
    if (this.counted++ >= MAX_STEPS)
      throw new JsError("StepLimit", `More than ${MAX_STEPS} steps`, line);
    if (this.quiet) return;
    this.steps.push({
      line,
      event,
      ...(detail !== undefined ? { detail } : {}),
      frames: this.view(),
      output: [...this.output],
      ...(this.track ? this.arrayView() : {}),
    });
  }

  /** Notes what code did to an array, for the next recorded step. */
  note(arr: Val[], kind: OpKind, extra: Omit<ArrOp, "id" | "kind"> = {}) {
    if (!this.track) return;
    if (this.pendingOps.length >= 12) this.pendingOps.shift();
    this.pendingOps.push({ arr, kind, ...extra });
  }

  private arrId(arr: Val[]) {
    let id = this.arrIds.get(arr);
    if (id === undefined) {
      id = this.nextArr++;
      this.arrIds.set(arr, id);
    }
    return id;
  }

  /** Every array a variable points at, with all its names, and the ops. */
  private arrayView(): Pick<Step, "arrays" | "ops"> {
    const found = new Map<Val[], string[]>();
    for (const f of this.frames)
      for (const env of f.scopes)
        for (const [name, b] of env.vars)
          if (b.ready && Array.isArray(b.value)) {
            const names = found.get(b.value) ?? [];
            if (!names.includes(name)) names.push(name);
            found.set(b.value, names);
          }
    for (const [arr, label] of this.building)
      if (!found.has(arr)) found.set(arr, [label]);
    // A row of a 2D array that has no name of its own is drawn inside its
    // parent: what happens to it lights up the parent's box.
    const parentOf = new Map<Val[], { parent: Val[]; index: number }>();
    for (const arr of found.keys())
      arr.forEach((x, index) => {
        if (Array.isArray(x) && !found.has(x) && !parentOf.has(x))
          parentOf.set(x, { parent: arr, index });
      });
    const pending = this.pendingOps.map((op) => {
      const up = found.has(op.arr) ? undefined : parentOf.get(op.arr);
      return up
        ? {
            ...op,
            arr: up.parent,
            index: up.index,
            inner: op.index,
            kind:
              op.kind === "read" || op.kind === "visit"
                ? op.kind
                : ("write" as OpKind),
          }
        : op;
    });
    for (const op of pending) if (!found.has(op.arr)) found.set(op.arr, []);
    const arrays: ArrView[] = [...found].slice(0, 8).map(([arr, names]) => ({
      id: this.arrId(arr),
      names,
      items: arr
        .slice(0, 40)
        .map((x) =>
          Array.isArray(x)
            ? x.slice(0, 12).map((y) => show(y, true))
            : show(x, true),
        ),
    }));
    const ops = pending.map(({ arr, ...op }) => ({
      ...op,
      id: this.arrId(arr),
    }));
    this.pendingOps = [];
    return { arrays, ops };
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
          for (const name of patternNames(d.id))
            if (!env.vars.has(name))
              env.vars.set(name, {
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
              this.bind(id, item, loop, (leaf, v) =>
                this.declare(
                  loop,
                  this.leafName(leaf),
                  left.kind as Kind,
                  v,
                  left,
                ),
              );
            } else if (left.type === "Identifier") {
              this.write(loop, left.name, item, left);
            } else if (
              left.type === "ArrayPattern" ||
              left.type === "ObjectPattern"
            ) {
              this.assign(left, item, loop);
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
      if (s.kind === "const" && !d.init)
        this.fail("SyntaxError", "Missing initializer in const declaration", d);
      if (d.id.type !== "Identifier") {
        if (!d.init)
          this.fail("SyntaxError", "Missing initializer in destructuring", d);
        const value = this.eval(d.init, env);
        this.bind(d.id, value, env, (leaf, v) =>
          this.define(env, this.leafName(leaf), s.kind as Kind, v, d),
        );
        continue;
      }
      const name = d.id.name;
      const value = d.init ? this.eval(d.init, env, name) : undefined;
      this.define(env, name, s.kind as Kind, value, d, !!d.init);
    }
  }

  /** Declares one name from a let, const or var declaration. */
  private define(
    env: Env,
    name: string,
    kind: Kind,
    value: Val,
    d: Node,
    hasInit = true,
  ) {
    if (kind === "var") {
      const scope = this.functionScope(env);
      if (hasInit || !scope.vars.has(name))
        scope.vars.set(name, { value, kind: "var", ready: true });
      return;
    }
    const b = env.vars.get(name);
    if (b && b.ready)
      this.fail(
        "SyntaxError",
        `Identifier '${name}' has already been declared`,
        d,
      );
    env.vars.set(name, { value, kind, ready: true });
  }

  private leafName(leaf: Pattern): string {
    if (leaf.type !== "Identifier")
      return this.fail("SyntaxError", "Invalid destructuring target", leaf);
    return leaf.name;
  }

  /** Destructuring: hands every leaf of the pattern its part of the value. */
  bind(
    p: Pattern,
    value: Val,
    env: Env,
    leaf: (target: Pattern, value: Val) => void,
  ): void {
    switch (p.type) {
      case "Identifier":
      case "MemberExpression":
        return leaf(p, value);
      case "AssignmentPattern":
        return this.bind(
          p.left,
          value === undefined
            ? this.eval(
                p.right,
                env,
                p.left.type === "Identifier" ? p.left.name : "",
              )
            : value,
          env,
          leaf,
        );
      case "ArrayPattern": {
        const list =
          typeof value === "string"
            ? [...value]
            : Array.isArray(value)
              ? value
              : this.fail(
                  "TypeError",
                  `${show(value, true)} is not iterable`,
                  p,
                );
        p.elements.forEach((el, i) => {
          if (!el) return;
          if (el.type === "RestElement")
            this.bind(el.argument, list.slice(i), env, leaf);
          else this.bind(el, list[i], env, leaf);
        });
        return;
      }
      case "ObjectPattern": {
        if (value === null || value === undefined)
          this.fail(
            "TypeError",
            `Cannot destructure '${show(value, true)}' as it is ${value}.`,
            p,
          );
        const used: string[] = [];
        for (const prop of p.properties) {
          if (prop.type === "RestElement") {
            const rest: Obj = Object.create(null);
            if (isObj(value))
              for (const k of Object.keys(value))
                if (!used.includes(k)) rest[k] = value[k];
            this.bind(prop.argument, rest, env, leaf);
            continue;
          }
          const key = prop.computed
            ? toStr(this.eval(prop.key as Expression, env))
            : prop.key.type === "Identifier"
              ? prop.key.name
              : String((prop.key as { value: unknown }).value);
          used.push(key);
          this.bind(prop.value, this.member(value, key, prop), env, leaf);
        }
        return;
      }
      default:
        return this.fail("Unsupported", p.type, p);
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
        return capped(out, e);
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
        return capped(out, e);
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
        return capped((x as number) + (y as number), node);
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
    if (target.type === "ArrayPattern" || target.type === "ObjectPattern")
      return this.bind(target, value, env, (leaf, v) =>
        this.assign(leaf, v, env),
      );
    if (target.type === "MemberExpression" && target.object.type !== "Super") {
      const obj = this.eval(target.object, env);
      const k = this.key(target, env);
      if (k === "__proto__" || k === "constructor" || k === "prototype")
        this.fail("Unsupported", k, target);
      if (Array.isArray(obj)) {
        if (k === "length") {
          const n = Number(value);
          if (!Number.isInteger(n) || n < 0 || n > 100_000)
            this.fail("RangeError", "Invalid array length", target);
          obj.length = n;
          this.note(obj, "length");
        } else if (/^\d+$/.test(k)) {
          const i = Number(k);
          if (i > 100_000)
            this.fail("RangeError", "Index too large for this lab", target);
          obj[i] = value;
          this.note(obj, "write", { index: i });
        } else this.fail("Unsupported", `array.${k}`, target);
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
      if (/^\d+$/.test(k)) {
        const i = Number(k);
        if (i < obj.length) this.note(obj, "read", { index: i });
        return obj[i];
      }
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
        this.bind(target, value, local, (leaf, v) =>
          local.vars.set(this.leafName(leaf), {
            value: v,
            kind: "param",
            ready: true,
          }),
        );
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
        out.push(...patternNames(d.id));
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

/** Every name a declaration pattern binds: `a`, `[a, b]`, `{ x, y: z }`. */
function patternNames(p: Pattern | null): string[] {
  if (!p) return [];
  switch (p.type) {
    case "Identifier":
      return [p.name];
    case "AssignmentPattern":
      return patternNames(p.left);
    case "RestElement":
      return patternNames(p.argument);
    case "ArrayPattern":
      return p.elements.flatMap((el) => patternNames(el));
    case "ObjectPattern":
      return p.properties.flatMap((prop) =>
        patternNames(prop.type === "RestElement" ? prop : prop.value),
      );
    default:
      return [];
  }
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

const ARRAY: Obj = Object.assign(Object.create(null), {
  isArray: fn("isArray", ([x]) => Array.isArray(x)),
  of: fn("of", (a) => [...a]),
  from: fn("from", ([x, f], it) => {
    let list: Val[];
    if (typeof x === "string") list = [...x];
    else if (Array.isArray(x)) list = [...x];
    else if (isObj(x) && typeof x.length === "number") {
      const n = x.length;
      if (!Number.isInteger(n) || n < 0 || n > 100_000)
        it.fail("RangeError", "Invalid array length");
      list = Array.from({ length: n }, () => undefined);
    } else list = [];
    if (f === undefined) return list;
    const cb = callback(it, f, "Array.from");
    return list.map((v, i) => it.call(cb, [v, i]));
  }),
});

const keysOf = (x: Val): string[] =>
  Array.isArray(x)
    ? x.map((_, i) => String(i))
    : isObj(x)
      ? Object.keys(x)
      : typeof x === "string"
        ? [...x].map((_, i) => String(i))
        : [];

const OBJECT: Obj = Object.assign(Object.create(null), {
  keys: fn("keys", ([x]) => keysOf(x)),
  values: fn("values", ([x]) =>
    keysOf(x).map((k) => (x as Record<string, Val>)[k]),
  ),
  entries: fn("entries", ([x]) =>
    keysOf(x).map((k) => [k, (x as Record<string, Val>)[k]]),
  ),
});

const GLOBALS: Record<string, Val> = {
  console: CONSOLE,
  Math: MATH,
  Array: ARRAY,
  Object: OBJECT,
  Number: fn("Number", ([x]) => Number(prim(x))),
  String: fn("String", ([x]) => toStr(x)),
  Boolean: fn("Boolean", ([x]) => !!x),
  parseInt: fn("parseInt", ([x, r]) =>
    parseInt(toStr(x), r === undefined ? undefined : num(r)),
  ),
  parseFloat: fn("parseFloat", ([x]) => parseFloat(toStr(x))),
  isNaN: fn("isNaN", ([x]) => isNaN(num(x))),
};

/** Index arguments the way JavaScript reads them: negative counts from the end. */
const at = (n: Val, len: number, dflt: number) => {
  if (n === undefined) return dflt;
  const i = Math.trunc(num(n)) || 0;
  return i < 0 ? Math.max(0, len + i) : Math.min(i, len);
};

/** The default sort order: by text, as JavaScript does — "10" before "9". */
const byText = (a: Val, b: Val) => {
  if (a === undefined) return b === undefined ? 0 : 1;
  if (b === undefined) return -1;
  const x = toStr(a);
  const y = toStr(b);
  return x < y ? -1 : x > y ? 1 : 0;
};

function flatten(arr: Val[], depth: number): Val[] {
  return arr.flatMap((x) =>
    Array.isArray(x) && depth > 0 ? flatten(x, depth - 1) : [x],
  );
}

function arrayMethod(arr: Val[], k: string): Builtin | undefined {
  // Calls a callback on every item, noting the visit for the animation.
  const each = (it: Interp, f: Val, name: string) => {
    const cb = callback(it, f, name);
    return (x: Val, i: number, extra: Val[] = []) => {
      it.note(arr, "visit", { index: i, method: name });
      return it.call(cb, [...extra, x, i]);
    };
  };
  switch (k) {
    case "push":
      return fn("push", (a, it) => {
        if (arr.length + a.length > 100_000)
          it.fail("RangeError", "Array too large for this lab");
        const n = arr.push(...a);
        it.note(arr, "push", { index: n - a.length, count: a.length });
        return n;
      });
    case "pop":
      return fn("pop", (_, it) => {
        if (arr.length)
          it.note(arr, "pop", {
            index: arr.length - 1,
            value: show(arr[arr.length - 1], true),
          });
        return arr.pop();
      });
    case "shift":
      return fn("shift", (_, it) => {
        if (arr.length)
          it.note(arr, "shift", { index: 0, value: show(arr[0], true) });
        return arr.shift();
      });
    case "unshift":
      return fn("unshift", (a, it) => {
        const n = arr.unshift(...a);
        it.note(arr, "unshift", { index: 0, count: a.length });
        return n;
      });
    case "includes":
      return fn("includes", ([x]) => arr.includes(x));
    case "indexOf":
      return fn("indexOf", ([x]) => arr.indexOf(x));
    case "lastIndexOf":
      return fn("lastIndexOf", ([x]) => arr.lastIndexOf(x));
    case "at":
      return fn("at", ([i], it) => {
        const n = Math.trunc(num(i)) || 0;
        const idx = n < 0 ? arr.length + n : n;
        if (idx >= 0 && idx < arr.length) it.note(arr, "read", { index: idx });
        return arr[idx];
      });
    case "join":
      return fn("join", ([sep]) =>
        capped(
          arr
            .map((x) => (x == null ? "" : toStr(x)))
            .join(sep === undefined ? "," : toStr(sep)),
        ),
      );
    case "toString":
      return fn("toString", () => toStr(arr));
    case "slice":
      return fn("slice", ([s, e]) =>
        arr.slice(
          s === undefined ? undefined : num(s),
          e === undefined ? undefined : num(e),
        ),
      );
    case "splice":
      return fn("splice", (a, it) => {
        const start = at(a[0], arr.length, 0);
        const del =
          a.length < 2
            ? arr.length - start
            : Math.max(0, Math.min(arr.length - start, num(a[1]) || 0));
        const items = a.slice(2);
        const removed = arr.splice(start, del, ...items);
        it.note(arr, "splice", {
          index: start,
          count: removed.length,
          added: items.length,
          value: show(removed, true),
        });
        return removed;
      });
    case "concat":
      return fn("concat", (a) =>
        capped(
          arr.concat(...a.map((x) => (Array.isArray(x) ? [x] : x)).flat(1)),
        ),
      );
    case "reverse":
      return fn("reverse", (_, it) => {
        arr.reverse();
        it.note(arr, "reverse");
        return arr;
      });
    case "fill":
      return fn("fill", ([v, s, e], it) => {
        const from = at(s, arr.length, 0);
        const to = at(e, arr.length, arr.length);
        arr.fill(v, from, to);
        it.note(arr, "fill", { index: from, count: Math.max(0, to - from) });
        return arr;
      });
    case "flat":
      return fn("flat", ([d]) =>
        flatten(arr, d === undefined ? 1 : Math.min(20, num(d))),
      );
    case "sort":
      return fn("sort", ([f], it) => {
        const cmp =
          f === undefined
            ? byText
            : (() => {
                const cb = callback(it, f, "sort");
                return (a: Val, b: Val) => {
                  if (a === undefined) return b === undefined ? 0 : 1;
                  if (b === undefined) return -1;
                  return num(it.call(cb, [a, b])) || 0;
                };
              })();
        arr.sort(cmp);
        it.note(arr, "sort");
        return arr;
      });
    case "forEach":
      return fn("forEach", ([f], it) => {
        const visit = each(it, f, "forEach");
        arr.forEach((x, i) => visit(x, i));
        return undefined;
      });
    case "map":
      return fn("map", ([f], it) => {
        const visit = each(it, f, "map");
        const out: Val[] = [];
        return it.build(out, "map(…) →", () => {
          for (let i = 0; i < arr.length; i++) {
            // Holes stay holes, as in JavaScript.
            if (!(i in arr)) {
              out.length = i + 1;
              continue;
            }
            out[i] = visit(arr[i], i);
            it.note(out, "push", { index: i, count: 1 });
          }
          return out;
        });
      });
    case "flatMap":
      return fn("flatMap", ([f], it) => {
        const visit = each(it, f, "flatMap");
        return flatten(
          arr.map((x, i) => visit(x, i)),
          1,
        );
      });
    case "filter":
      return fn("filter", ([f], it) => {
        const visit = each(it, f, "filter");
        const out: Val[] = [];
        return it.build(out, "filter(…) →", () => {
          arr.forEach((x, i) => {
            if (!visit(x, i)) return;
            out.push(x);
            it.note(out, "push", { index: out.length - 1, count: 1 });
          });
          return out;
        });
      });
    case "find":
      return fn("find", ([f], it) => {
        const visit = each(it, f, "find");
        return arr.find((x, i) => !!visit(x, i));
      });
    case "findIndex":
      return fn("findIndex", ([f], it) => {
        const visit = each(it, f, "findIndex");
        return arr.findIndex((x, i) => !!visit(x, i));
      });
    case "findLast":
      return fn("findLast", ([f], it) => {
        const visit = each(it, f, "findLast");
        for (let i = arr.length - 1; i >= 0; i--)
          if (visit(arr[i], i)) return arr[i];
        return undefined;
      });
    case "some":
      return fn("some", ([f], it) => {
        const visit = each(it, f, "some");
        return arr.some((x, i) => !!visit(x, i));
      });
    case "every":
      return fn("every", ([f], it) => {
        const visit = each(it, f, "every");
        return arr.every((x, i) => !!visit(x, i));
      });
    case "reduce":
      return fn("reduce", (a, it) => {
        const visit = each(it, a[0], "reduce");
        if (a.length > 1)
          return arr.reduce<Val>((acc, x, i) => visit(x, i, [acc]), a[1]);
        if (!arr.length)
          it.fail("TypeError", "Reduce of empty array with no initial value");
        return arr.reduce((acc, x, i) => visit(x, i, [acc]));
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
        return times >= 0 && times <= 1000 ? capped(s.repeat(times)) : "";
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
type RunOptions = {
  arrays?: boolean;
  /** Count steps but record none: only the output and the error matter. */
  quiet?: boolean;
};

export function runJs(code: string, options: RunOptions = {}): RunResult {
  return { code, ...runParsed(code, options) };
}

function runParsed(code: string, options: RunOptions): RunResult {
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
  it.track = !!options.arrays;
  it.quiet = !!options.quiet;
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
