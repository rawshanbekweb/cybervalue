"use client";
import { useActionState, useId } from "react";
import { useTranslator } from "@/components/locale-provider";
import {
  registerSoloAction,
  registerTeamAction,
  saveWriteupAction,
  submitFlagAction,
  submitSecretFlagAction,
  unlockHintAction,
  withdrawAction,
  type FlagState,
  type FormState,
  type SecretState,
} from "@/app/challenges/actions";

function Message({ state }: { state: FormState }) {
  const t = useTranslator();
  if (state?.error)
    return (
      <p className="ctf-error" role="alert">
        {t(state.error)}
      </p>
    );
  if (state?.success)
    return (
      <p className="ctf-success" role="status">
        {t(state.success)}
      </p>
    );
  return null;
}

export function RegisterButtons({
  slug,
  team,
  solo,
}: {
  slug: string;
  team: boolean;
  solo: boolean;
}) {
  const t = useTranslator();
  const [teamState, teamAction, teamPending] = useActionState(
    registerTeamAction.bind(null, slug),
    undefined,
  );
  const [soloState, soloAction, soloPending] = useActionState(
    registerSoloAction.bind(null, slug),
    undefined,
  );
  return (
    <div className="ctf-form">
      <div className="ctf-actions">
        {team && (
          <form action={teamAction}>
            <button type="submit" className="ctf-button" disabled={teamPending}>
              {t("Register my team")}
            </button>
          </form>
        )}
        {solo && (
          <form action={soloAction}>
            <button
              type="submit"
              className={team ? "ctf-button is-ghost" : "ctf-button"}
              disabled={soloPending}
            >
              {t("Play on my own")}
            </button>
          </form>
        )}
      </div>
      <Message state={teamState ?? soloState} />
    </div>
  );
}

export function WithdrawButton({ slug }: { slug: string }) {
  const t = useTranslator();
  const [state, action, pending] = useActionState(
    withdrawAction.bind(null, slug),
    undefined,
  );
  return (
    <form
      action={action}
      className="ctf-form"
      onSubmit={(event) => {
        if (!confirm(t("Withdraw from this competition?")))
          event.preventDefault();
      }}
    >
      <div className="ctf-actions">
        <button
          type="submit"
          className="ctf-button is-ghost"
          disabled={pending}
        >
          {t("Withdraw")}
        </button>
      </div>
      <Message state={state} />
    </form>
  );
}

export function FlagForm({
  slug,
  challengeId,
}: {
  slug: string;
  challengeId: string;
}) {
  const t = useTranslator();
  const id = useId();
  const [state, action, pending] = useActionState<FlagState, FormData>(
    submitFlagAction.bind(null, slug, challengeId),
    undefined,
  );
  return (
    <form action={action} className="ctf-flag-form">
      <label htmlFor={id} className="ctf-hidden-label">
        {t("Flag")}
      </label>
      <input
        id={id}
        name="flag"
        className="ctf-input"
        placeholder="CV{...}"
        required
        maxLength={200}
        autoComplete="off"
        spellCheck={false}
        aria-invalid={state?.result === "wrong" ? true : undefined}
      />
      <button type="submit" className="ctf-button" disabled={pending}>
        {pending ? t("Checking…") : t("Submit")}
      </button>
      <p className="ctf-flag-result" role="status" aria-live="polite">
        {state?.error && <span className="ctf-error">{t(state.error)}</span>}
        {state?.result === "wrong" && (
          <span className="ctf-error">{t("Not this flag. Try again.")}</span>
        )}
        {state?.result === "correct" && (
          <span className="ctf-success">
            {t("Correct! The flag is yours.")}
          </span>
        )}
        {state?.result === "already" && (
          <span className="ctf-success">
            {t("Already solved by your side.")}
          </span>
        )}
      </p>
    </form>
  );
}

export function HintButton({
  slug,
  hintId,
  cost,
}: {
  slug: string;
  hintId: string;
  cost: number;
}) {
  const t = useTranslator();
  const [state, action, pending] = useActionState(
    unlockHintAction.bind(null, slug, hintId),
    undefined,
  );
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (
          cost > 0 &&
          !confirm(t("Open this hint for {cost} points?", { cost }))
        )
          event.preventDefault();
      }}
    >
      <button type="submit" className="ctf-button is-ghost" disabled={pending}>
        {cost > 0
          ? t("Open a hint (−{cost} points)", { cost })
          : t("Open a hint (free)")}
      </button>
      <Message state={state} />
    </form>
  );
}

/** The board's field for flags found outside the listed challenges. */
export function SecretFlagForm({ slug }: { slug: string }) {
  const t = useTranslator();
  const id = useId();
  const [state, action, pending] = useActionState<SecretState, FormData>(
    submitSecretFlagAction.bind(null, slug),
    undefined,
  );
  return (
    <details className="ctf-secret">
      <summary>🕵️ {t("Found a secret flag?")}</summary>
      <p className="ctf-muted ctf-small">
        {t(
          "Some flags are not on the board: they hide on the site, in files or in announcements. Found one? Type it here.",
        )}
      </p>
      <form action={action} className="ctf-flag-form">
        <label htmlFor={id} className="ctf-hidden-label">
          {t("Secret flag")}
        </label>
        <input
          id={id}
          name="flag"
          className="ctf-input"
          placeholder="CV{secret...}"
          required
          maxLength={200}
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" className="ctf-button" disabled={pending}>
          {pending ? t("Checking…") : t("Submit")}
        </button>
        <p className="ctf-flag-result" role="status" aria-live="polite">
          {state?.error && <span className="ctf-error">{t(state.error)}</span>}
          {state?.result === "wrong" && (
            <span className="ctf-error">
              {t("No secret flag matches this.")}
            </span>
          )}
          {state?.result === "correct" && (
            <span className="ctf-success">
              {t("Secret found: “{title}”!", { title: state.title ?? "" })}
            </span>
          )}
          {state?.result === "already" && (
            <span className="ctf-success">
              {t("Already solved by your side.")}
            </span>
          )}
        </p>
      </form>
    </details>
  );
}

/** A write-up of a solved challenge, after the competition. */
export function WriteupForm({
  slug,
  challengeId,
  body,
  approved,
}: {
  slug: string;
  challengeId: string;
  body: string;
  approved: boolean | null;
}) {
  const t = useTranslator();
  const id = useId();
  const [state, action, pending] = useActionState<FormState, FormData>(
    saveWriteupAction.bind(null, slug, challengeId),
    undefined,
  );
  return (
    <form action={action} className="ctf-writeup-form">
      <label htmlFor={id} className="ctf-label">
        {t("Your write-up")}
        {approved === true && ` · ${t("published")}`}
        {approved === false && ` · ${t("waiting for approval")}`}
      </label>
      <textarea
        id={id}
        name="body"
        className="ctf-input"
        rows={6}
        minLength={80}
        maxLength={10000}
        required
        defaultValue={body}
        placeholder={t(
          "How did you solve it? Steps, tools, what you learned… Markdown works.",
        )}
      />
      <button type="submit" className="ctf-button is-ghost" disabled={pending}>
        {pending ? t("Saving…") : t("Save the write-up")}
      </button>
      <Message state={state} />
    </form>
  );
}
