/*
  Stage 6 blocks:
    PlaybookView → tabs of real-life playbooks, each with a template and a practice box
    CapstoneView → write a build prompt from a skeleton, get checklist feedback from the AI
*/
import { useEffect, useState } from "react";
import type { CapstoneBlock, PlaybookBlock } from "../../content/types";
import { useGenerate } from "../../ai/useGenerate";
import { createStore } from "../../storage/store";
import { saveResult, savedResults } from "../../storage/saved";
import { CopyButton } from "../tools/CopyButton";
import { PracticeBox } from "../tools/PracticeBox";
import { ResponseView } from "../tools/ResponseView";
import { SaveToLibrary } from "../tools/SaveToLibrary";
import { SendButton } from "../tools/SendButton";

export function PlaybookView({ block }: { block: PlaybookBlock }) {
  const [selected, setSelected] = useState(0);
  const book = block.books[selected];

  return (
    <div className="lesson-block">
      {block.heading && <h3 className="lesson-h3">{block.heading}</h3>}
      {block.intro && <p className="muted lesson-intro">{block.intro}</p>}

      <div className="segmented segmented--wrap" role="tablist" aria-label="Playbooks">
        {block.books.map((b, i) => (
          <button
            key={b.name}
            type="button"
            role="tab"
            aria-selected={i === selected}
            className={i === selected ? "segmented__btn label is-active" : "segmented__btn label"}
            onClick={() => setSelected(i)}
          >
            {b.name}
          </button>
        ))}
      </div>

      <div className="card playbook">
        <p className="label faint">When to use it</p>
        <p>{book.when}</p>
        <p className="label faint playbook__gap">Template · replace the [brackets]</p>
        <div className="prompt-box">{book.template}</div>
        <CopyButton text={book.template} label="Copy template" />
        <p className="analogy__tip small muted">
          <span className="label">Pro move</span> {book.proMove}
        </p>
      </div>

      {/* key: a fresh practice box, pre-filled with this playbook's template */}
      <PracticeBox key={book.name} initialPrompt={book.template} label="Try it: fill in the brackets, then send" />
    </div>
  );
}

/** Asks Gemini to review a build prompt, not to build anything. */
const reviewBuildPrompt = (prompt: string) => `You are a friendly senior developer coaching a college student.
Review the build prompt between the lines, which they will give to an AI coding tool.
If any [brackets] are still unfilled, say so first.

Then check it against these 6 points, one bullet each: ✓ or ✗, the point, and a reason under 15 words.
1. Clear goal  2. Defined users  3. Small, scoped v1 features  4. Out of scope stated
5. Tech and constraints  6. Staged build that asks for a plan first

End with one line starting with "**Tip:**" giving the single most useful improvement.
Do not write any code and do not build the app.

---
${prompt}
---`;

/** The capstone draft is kept between visits, so the learner can come back to it. */
const capstoneDraft = createStore<string>("capstoneDraft", "");

export function CapstoneView({ block }: { block: CapstoneBlock }) {
  const draft = capstoneDraft.use() || block.skeleton;
  const ai = useGenerate();
  const loading = ai.state.status === "loading";
  const edited = draft.trim() !== block.skeleton.trim();

  // Coming back? Show the last feedback.
  const { restore } = ai;
  useEffect(() => {
    const saved = savedResults.get()[block.saveAs];
    if (saved) restore(saved.result);
  }, [block.saveAs, restore]);

  async function getFeedback() {
    const r = await ai.run(reviewBuildPrompt(draft.trim()));
    if (r.ok) saveResult(block.saveAs, draft.trim(), r.text);
  }

  return (
    <div className="lesson-block">
      {block.heading && <h3 className="lesson-h3">{block.heading}</h3>}
      {block.intro && <p className="muted lesson-intro">{block.intro}</p>}
      <div className="card">
        <label className="label muted field-label" htmlFor="capstone-draft">
          Your build prompt
        </label>
        <textarea
          id="capstone-draft"
          className="prompt-input"
          rows={16}
          value={draft}
          onChange={(e) => capstoneDraft.set(e.target.value)}
          disabled={loading}
        />
        <div className="practice__actions">
          <SendButton onClick={getFeedback} loading={loading} disabled={!edited} label="Get feedback" />
          <CopyButton text={draft} label="Copy prompt" />
          {edited && !loading && <SaveToLibrary prompt={draft.trim()} />}
          {edited && !loading && (
            <button
              type="button"
              className="btn btn--quiet label"
              onClick={() => window.confirm("Start over from the empty skeleton?") && capstoneDraft.set("")}
            >
              Start over
            </button>
          )}
        </div>
        {!edited && <p className="small faint" style={{ marginTop: 8 }}>Fill in the [brackets] with your own app idea first.</p>}
        <ResponseView state={ai.state} />
      </div>
    </div>
  );
}
