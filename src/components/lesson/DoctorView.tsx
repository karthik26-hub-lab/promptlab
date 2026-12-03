/*
  PROMPT DOCTOR (Stage 5)
  Tabs pick a weak prompt. The learner rewrites it, can ask Gemini to check the
  rewrite against the 4-point checklist, then runs both prompts side by side.
*/
import { useId, useState } from "react";
import type { DoctorBlock } from "../../content/types";
import { useGenerate } from "../../ai/useGenerate";
import { saveResult } from "../../storage/saved";
import { ResponseView } from "../tools/ResponseView";
import { SendButton } from "../tools/SendButton";
import { StatusDot } from "../ui/StatusDot";

/** Asks Gemini to grade a prompt, not answer it. */
const checkPrompt = (prompt: string) => `You are a friendly prompt-writing coach for college students.
Check the prompt between the lines against these 4 checks:
1. Clear goal  2. Enough context  3. Defined format  4. Sensible limits

For each check write one bullet: ✓ or ✗, the check name, and a reason under 12 words.
Then one line starting with "**Tip:**" giving the single most useful improvement.
Do not rewrite the prompt and do not answer it.

---
${prompt}
---`;

type Patient = DoctorBlock["patients"][number];

export function DoctorView({ block }: { block: DoctorBlock }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="lesson-block">
      {block.heading && <h3 className="lesson-h3">{block.heading}</h3>}
      {block.intro && <p className="muted lesson-intro">{block.intro}</p>}

      <div className="segmented" role="tablist" aria-label="Patients">
        {block.patients.map((p, i) => (
          <button
            key={p.name}
            type="button"
            role="tab"
            aria-selected={i === selected}
            className={i === selected ? "segmented__btn label is-active" : "segmented__btn label"}
            onClick={() => setSelected(i)}
          >
            {String(i + 1).padStart(2, "0")} {p.name}
          </button>
        ))}
      </div>

      {/* key: a fresh case (empty boxes) for each patient */}
      <PatientCase key={selected} patient={block.patients[selected]} saveAs={block.saveAs} />
    </div>
  );
}

function PatientCase({ patient, saveAs }: { patient: Patient; saveAs: string }) {
  const id = useId();
  const [fix, setFix] = useState(patient.prompt);
  const [showHint, setShowHint] = useState(false);
  const feedback = useGenerate();
  const weak = useGenerate();
  const fixed = useGenerate();
  const busy = [feedback, weak, fixed].some((g) => g.state.status === "loading");
  const changed = fix.trim() !== patient.prompt.trim() && fix.trim() !== "";

  async function runBoth() {
    fixed.reset();
    const a = await weak.run(patient.prompt);
    if (!a.ok) return;
    const b = await fixed.run(fix.trim());
    if (b.ok) saveResult(saveAs, fix.trim(), b.text);
  }

  return (
    <div className="card">
      <p className="label muted">The patient</p>
      <div className="prompt-box">{patient.prompt}</div>

      <button type="button" className="btn btn--quiet label" onClick={() => setShowHint((s) => !s)}>
        {showHint ? "Hide symptoms" : "Show symptoms (hint)"}
      </button>
      {showHint && (
        <ul className="md-list doctor__symptoms">
          {patient.symptoms.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}

      <label className="label muted field-label doctor__label" htmlFor={id}>
        Your fixed prompt
      </label>
      <textarea
        id={id}
        className="prompt-input"
        rows={6}
        value={fix}
        onChange={(e) => setFix(e.target.value)}
        disabled={busy}
      />

      <div className="practice__actions">
        <SendButton onClick={runBoth} loading={weak.state.status === "loading" || fixed.state.status === "loading"} disabled={!changed || busy} label="Run both" />
        <button
          type="button"
          className="btn label"
          onClick={() => feedback.run(checkPrompt(fix.trim()))}
          disabled={!changed || busy}
        >
          Check my prompt
        </button>
        {!changed && <span className="label faint practice__hint">Rewrite the prompt first</span>}
      </div>

      {feedback.state.status !== "idle" && (
        <div className="doctor__feedback">
          <p className="label faint">Checklist feedback</p>
          <ResponseView state={feedback.state} />
        </div>
      )}

      <div className="compare compare--answers">
        <div className="compare__side">
          <p className="label compare__label">
            <StatusDot tone="off" /> Weak prompt
          </p>
          <ResponseView state={weak.state} scroll emptyText="Answer appears here" />
        </div>
        <div className="compare__side">
          <p className="label compare__label">
            <StatusDot /> Your fix
          </p>
          <ResponseView state={fixed.state} scroll emptyText={weak.state.status === "error" ? "Skipped" : "Answer appears here"} />
        </div>
      </div>
    </div>
  );
}
