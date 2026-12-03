import type { Stage } from "./types";

/*
  STAGE 5 — Judging prompts
  Part 1: a 4-point checklist for spotting weak prompts.
  Part 2: Prompt Doctor — fix weak prompts, get AI feedback, compare ("s5-doctor").
  Part 3: check answers before trusting them — spot-the-mistake quiz + live self-check.
*/

export const stage5: Stage = {
  id: 5,
  title: "Judging prompts",
  short: "Judging prompts",
  summary: "Spot weak prompts, fix them, and check answers before you trust them.",
  status: "ready",
  blocks: [
    /* ================= PART 1: the checklist ================= */
    {
      type: "section",
      title: "The 4-point checklist",
      intro: "Before you press send, run your prompt past four quick questions. If one is a no, the answer will probably guess.",
    },
    {
      type: "points",
      items: [
        { title: "Clear goal", body: "Could someone else read it and know exactly what you want back?" },
        { title: "Enough context", body: "Does it know who you are, your situation, and what the answer is for?" },
        { title: "Defined format", body: "Did you say what shape the answer should take: table, steps, email, length?" },
        { title: "Sensible limits", body: "Word count, level, tone, what to skip. Without limits it decides for you." },
      ],
    },
    {
      type: "text",
      body: [
        "A role and examples from Stage 3 are bonuses: great when tone or style matters, but not every prompt needs them. These four checks are the ones that matter almost every time.",
      ],
    },

    /* ================= PART 2: Prompt Doctor ================= */
    {
      type: "section",
      title: "Prompt Doctor",
      intro: "Three weak prompts walked in. Pick one, find what's wrong with it, and write the fix.",
    },
    {
      type: "doctor",
      intro:
        "Rewrite the patient in the box. Press Check my prompt for checklist feedback from the AI (1 request), then Run both to compare the weak and fixed answers (2 requests). Stuck? Show the symptoms.",
      saveAs: "s5-doctor",
      patients: [
        {
          name: "Notes",
          prompt: "make notes on cloud computing",
          symptoms: [
            "No level: school, 2nd-year engineering or a job interview?",
            "No purpose: exam revision, a viva or a presentation?",
            "No format or length: one page? bullet points? key terms?",
            "No focus: which topics from your syllabus matter most?",
          ],
        },
        {
          name: "SOP",
          prompt: "write my SOP for masters",
          symptoms: [
            "No course, university or country",
            "Nothing about you: degree, projects, internships, why this field",
            "No word limit or structure",
            "Risky: without your real details the AI will invent achievements. Tell it not to make anything up.",
          ],
        },
        {
          name: "Code bug",
          prompt:
            "why is my code not working\n\ndef average(nums):\n    total = 0\n    for n in nums:\n        total += n\n    return total / len(nums)\n\nprint(average([]))",
          symptoms: [
            "No error message: what does Python actually print?",
            "No expected vs actual: what should happen instead?",
            "No hint about what you already tried",
            "No format: do you want just the fix, or an explanation too?",
          ],
        },
      ],
    },
    {
      type: "text",
      body: [
        "Notice the SOP patient: the more personal the task, the more the AI fills gaps with made-up details. A good fix doesn't just add information. It also tells the AI what not to invent.",
      ],
    },

    /* ================= PART 3: check the answer ================= */
    {
      type: "section",
      title: "Check the answer before you trust it",
      intro: "A great prompt makes good answers more likely. It doesn't make them true.",
    },
    {
      type: "points",
      items: [
        { title: "Verify facts", body: "Names, dates, numbers and formulas. If it matters, check it somewhere else." },
        { title: "Ask it to review itself", body: "\"What might be wrong in your answer?\" It often catches its own mistakes." },
        { title: "Ask for its assumptions", body: "It fills gaps silently. Asking makes the guesses visible." },
        { title: "Cross-check what matters", body: "Your textbook, the official site, your professor, or a second source." },
        { title: "Know when not to trust it", body: "Health, money, legal matters, citations, exact numbers, and anything going into an exam or submission." },
      ],
    },
    {
      type: "spot",
      heading: "Spot the mistake",
      intro: "A student asked for presentation facts. The answer sounds confident. Three lines have problems. Can you find them?",
      question: "Give me 7 quick facts about photosynthesis for my biology presentation, with a source.",
      lines: [
        { text: "Photosynthesis happens mainly in the chloroplasts of plant cells." },
        { text: "Plants use light energy to turn carbon dioxide and water into glucose and oxygen." },
        {
          text: "Chlorophyll absorbs mostly green light, which is why leaves look green.",
          problem: "Backwards. Chlorophyll absorbs mostly red and blue light and reflects green, which is why leaves look green.",
        },
        { text: "The overall equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂." },
        {
          text: "Photosynthesis by land plants produces 98% of the oxygen in Earth's atmosphere every year.",
          problem: "A suspiciously exact number with no source. A large share of Earth's oxygen actually comes from ocean plankton. Exact stats are where AI most often goes wrong.",
        },
        { text: "The light-dependent reactions take place in the thylakoid membranes." },
        {
          text: "Source: Sharma, R. (2019). \"Light and Life: Photosynthesis Explained.\" Journal of Plant Studies, 42(3), 115–129.",
          problem: "Looks real, but AI often invents references that look exactly like this. Never cite a source you haven't found and opened yourself.",
        },
      ],
    },
    {
      type: "selfCheck",
      heading: "Make it check itself",
      intro:
        "Step 1: ask something where AI often sounds confident but gets details wrong. Step 2: send the answer back and ask it to check. (A chatbot sees the whole chat, so PromptLab sends your question and its answer together, just like a follow-up message.)",
      prompt: "Give me 3 research papers about how social media use affects students' sleep, with authors, year and journal.",
      followUps: [
        {
          label: "Review your answer",
          text: "Review your answer above. Which papers, authors or details might be wrong or made up? Say honestly how sure you are about each one.",
        },
        {
          label: "List your assumptions",
          text: "What assumptions did you make in your answer above? List them, and tell me exactly what I should verify before using it.",
        },
      ],
    },
    {
      type: "template",
      heading: "Your verification prompts",
      intro: "Paste this after any answer you're about to rely on, in any chatbot.",
      text: "Before I use this answer:\n1. Which parts are you least sure about?\n2. What assumptions did you make?\n3. Which facts, numbers or sources should I double-check, and where?",
    },
    {
      type: "checkpoint",
      requires: "s5-doctor",
      requiresText: "Fix at least one patient in the Prompt Doctor and run both to complete this stage.",
      title: "Stage 05 done",
      text: "You can judge a prompt with the 4-point checklist, fix weak ones, and check an answer before you trust it.",
    },
  ],
};
