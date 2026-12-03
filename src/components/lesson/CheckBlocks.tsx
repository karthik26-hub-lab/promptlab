/*
  Stage 5 "check the answer" blocks:
    SelfCheckView → run a prompt, then send the answer back with a follow-up
    SpotView      → tap the lines of an AI answer you don't trust (no key needed)
*/
import { useState } from "react";
import type { SelfCheckBlock, SpotBlock } from "../../content/types";
import { useGenerate } from "../../ai/useGenerate";
import { ResponseView } from "../tools/ResponseView";
import { SendButton } from "../tools/SendButton";

export function SelfCheckView({ block }: { block: SelfCheckBlock }) {
  const [prompt, setPrompt] = useState(block.prompt);
  const [answer, setAnswer] = useState(""); // the first answer, sent back with the follow-up
  const [asked, setAsked] = useState("");   // which follow-up was sent
  const first = useGenerate();
  const review = useGenerate();
  const busy = first.state.status === "loading" || review.state.status === "loading";

  async function send() {
    review.reset();
    setAnswer("");
    const r = await first.run(prompt.trim());
    if (r.ok) setAnswer(r.text);
  }

  // A chatbot sees the whole conversation; we do the same by sending it all together.
  function followUp(f: SelfCheckBlock["followUps"][number]) {
    setAsked(f.label);
    review.run(`${prompt.trim()}\n\nYou answered:\n---\n${answer}\n---\n\n${f.text}`);
  }

  return (
    <div className="lesson-block">
      {block.heading && <h3 className="lesson-h3">{block.heading}</h3>}
      {block.intro && <p className="muted lesson-intro">{block.intro}</p>}
      <div className="card">
        <label className="label muted field-label" htmlFor="selfcheck-prompt">
          Step 1 · Ask
        </label>
        <textarea
          id="selfcheck-prompt"
          className="prompt-input"
          rows={2}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={busy}
        />
        <div className="practice__actions">
          <SendButton onClick={send} loading={first.state.status === "loading"} disabled={!prompt.trim() || busy} />
        </div>
        <ResponseView state={first.state} scroll />

        {answer && (
          <>
            <p className="label muted doctor__label">Step 2 · Make it check itself</p>
            <div className="button-row">
              {block.followUps.map((f) => (
                <button key={f.label} type="button" className="btn label" onClick={() => followUp(f)} disabled={busy}>
                  {f.label}
                </button>
              ))}
            </div>
            {review.state.status !== "idle" && (
              <div className="doctor__feedback">
                <p className="label faint">{asked}</p>
                <ResponseView state={review.state} scroll />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function SpotView({ block }: { block: SpotBlock }) {
  const [flagged, setFlagged] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const toggle = (i: number) =>
    setFlagged((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));

  const wrong = block.lines.map((l, i) => (l.problem ? i : -1)).filter((i) => i >= 0);
  const found = wrong.filter((i) => flagged.includes(i)).length;
  const falseAlarms = flagged.filter((i) => !wrong.includes(i)).length;

  return (
    <div className="lesson-block">
      {block.heading && <h3 className="lesson-h3">{block.heading}</h3>}
      {block.intro && <p className="muted lesson-intro">{block.intro}</p>}
      <div className="card">
        <p className="label faint">The question</p>
        <div className="prompt-box">{block.question}</div>
        <p className="label faint">The AI's answer · tap every line you don't trust</p>

        <ol className="spot__lines">
          {block.lines.map((line, i) => {
            const isFlagged = flagged.includes(i);
            let cls = "spot__line";
            if (isFlagged) cls += " is-flagged";
            if (checked) cls += line.problem ? " is-wrong" : " is-ok";
            return (
              <li key={i}>
                <button type="button" className={cls} aria-pressed={isFlagged} onClick={() => !checked && toggle(i)}>
                  <span className="spot__mark label">{isFlagged ? "●" : "○"}</span>
                  <span>{line.text}</span>
                </button>
                {checked && line.problem && <p className="spot__why small">{line.problem}</p>}
              </li>
            );
          })}
        </ol>

        <div className="button-row">
          {checked ? (
            <>
              <span className="label">
                Found {found} of {wrong.length}
                {falseAlarms > 0 && ` · ${falseAlarms} false alarm${falseAlarms > 1 ? "s" : ""}`}
              </span>
              <button type="button" className="btn btn--quiet label" onClick={() => { setChecked(false); setFlagged([]); }}>
                Try again
              </button>
            </>
          ) : (
            <button type="button" className="btn btn--primary label" onClick={() => setChecked(true)} disabled={flagged.length === 0}>
              Check my answers
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
