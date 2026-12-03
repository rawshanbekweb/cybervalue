import { getCtfTranslator } from "@/lib/challenges/view";

export async function generateMetadata() {
  const t = await getCtfTranslator();
  return { title: t("Rules") };
}

const RULES = [
  "One person, one account. Do not share your account or create extra ones.",
  "Attack only the tasks and addresses given in the competition. The Cybervalue site, its servers and other players are off limits.",
  "Do not share flags, solutions or hints with other teams while a competition runs.",
  "Do not try to brute-force the flag form: the number of attempts is limited.",
  "Be respectful in team names, usernames and messages.",
  "Organisers may block accounts or teams that break the rules and remove their results.",
  "After the competition you are welcome to publish write-ups.",
];

const SCORING = [
  "A challenge starts at its full value and gets cheaper as more entrants solve it; everyone who solved it gets its current value.",
  "Speed bonus: the first, second and third entrant to solve a challenge get 10%, 6% and 3% of its current value on top.",
  "Opening a hint costs the points shown on it.",
  "Organisers may add a bonus or a penalty, with the reason shown on the entrant’s page.",
  "On a tie, the entrant who reached the score first ranks higher.",
];

export default async function RulesPage() {
  const t = await getCtfTranslator();
  return (
    <article className="ctf-rules" style={{ maxWidth: "70ch" }}>
      <p className="ctf-eyebrow">{t("Fair play")}</p>
      <h1 className="ctf-title">{t("Rules")}</h1>
      <ol>
        {RULES.map((rule) => (
          <li key={rule}>{t(rule)}</li>
        ))}
      </ol>
      <h2 className="ctf-h2">{t("How points are counted")}</h2>
      <ul>
        {SCORING.map((rule) => (
          <li key={rule}>{t(rule)}</li>
        ))}
      </ul>
      <p className="ctf-muted">
        {t(
          "Each competition may add its own rules on its page. Your account data is used only to run the competitions.",
        )}
      </p>
    </article>
  );
}
