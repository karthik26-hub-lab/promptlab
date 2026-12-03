import type { Stage } from "./types";

/*
  STAGE 6 — Real use & AI coding
  Part 1: five real-life playbooks with templates and a live practice box.
  Part 2: building apps with AI coding tools (architect vs builder, the build loop,
          anatomy of a build prompt, reviewing code, how PromptLab itself was built).
  Part 3: capstone — the learner's own build prompt, reviewed by the AI ("s6-capstone").
*/

export const stage6: Stage = {
  id: 6,
  title: "Real use & AI coding",
  short: "Real use & coding",
  summary: "Ready-made playbooks for everyday student life, and how to build real apps with AI coding tools.",
  status: "ready",
  blocks: [
    /* ================= PART 1: playbooks ================= */
    {
      type: "section",
      title: "Playbooks for real life",
      intro: "Everything you've learned, packed into templates for the things students actually do. Pick one, fill in the brackets, and send.",
    },
    {
      type: "playbook",
      books: [
        {
          name: "Study & exams",
          when: "An exam is coming, or a topic just won't stick.",
          template:
            "I'm a [year and branch] student preparing for my [subject] exam in [number] days. Topics: [list them]. I'm confident with [topics] but weak on [topics].\n\nQuiz me on my weak topics, one question at a time. Wait for my answer, tell me if I'm right, explain briefly if I'm wrong, then ask the next question. Start easy and get harder.",
          proMove:
            "Ask it to quiz you instead of explaining. Answering from memory is what makes things stick (remember retrieval practice from Stage 4's article?).",
        },
        {
          name: "Writing & emails",
          when: "Emails to professors, cover letters, any message you're nervous about sending.",
          template:
            "Write a short email to [who, and how you know them]. Purpose: [what you want]. Key details: [facts, dates, numbers]. Tone: [polite / friendly / firm]. Under [number] words, with a subject line.\n\nHere's my rough draft. Improve it but keep my meaning: [paste your draft, or delete this line]",
          proMove: "Give it your own rough draft. Editing your words keeps it sounding like you, not like a template.",
        },
        {
          name: "Summarising",
          when: "Long PDFs, chapters, lecture transcripts, articles.",
          template:
            "[paste the material here]\n\nSummarise the text above for a [level] student preparing for [purpose]. Give: 1) a 3-sentence overview, 2) the 5 key points as bullets, 3) terms I should memorise, with one-line definitions. Only use what's in the text, and tell me if something important seems missing.",
          proMove: "Material first, instruction last (Stage 4), and \"only use what's in the text\" stops it adding outside facts.",
        },
        {
          name: "Planning projects",
          when: "Group projects, hackathons, final-year projects, college events.",
          template:
            "Help me plan a [project type] with [team size] people over [time available]. Goal: [what done looks like]. Skills on the team: [skills]. Constraints: [budget, tools, deadlines].\n\nGive a week-by-week plan as a table (week, tasks, owner, done when). Then list the 3 biggest risks and how to reduce each one.",
          proMove: "Ask for the risks. A plan that names what could go wrong is far more useful than a perfect-looking timeline.",
        },
        {
          name: "Getting unstuck",
          when: "A bug you can't find, a blank page, a concept that won't click.",
          template:
            "I'm stuck on [the problem]. What I'm trying to do: [goal]. What I've tried: [attempts]. What happens instead: [error message or result].\n\nDon't give me the full answer yet. Ask me 2–3 questions to find where I'm going wrong, then give me a hint.",
          proMove: "Say what you already tried, so it doesn't suggest the same things. Asking for hints first means you actually learn it.",
        },
      ],
    },

    /* ================= PART 2: AI coding tools ================= */
    {
      type: "section",
      title: "Building apps with AI",
      intro: "You don't need to be an expert programmer to build something real anymore. But you do need to be a good director.",
    },
    {
      type: "text",
      body: [
        "AI coding tools like Claude Code, Cursor, GitHub Copilot and Gemini CLI can read a project and write or change code from plain-English instructions. They're fast and surprisingly good.",
        "But they build exactly what you describe, including the vague parts. Everything from Stages 3 to 5 applies, just with higher stakes: a vague prompt here doesn't give you a meh paragraph, it gives you a thousand lines of code you don't understand.",
      ],
    },
    {
      type: "analogy",
      name: "You're the architect",
      question: "Who does what?",
      analogy:
        "An architect doesn't lay bricks. They decide what gets built, where everything goes, and they inspect the work. The builder is fast and skilled, but follows the blueprint, gaps and all.",
      example:
        "Build only the login screen today. Layout: logo at the top, email and password fields, one Sign in button. Show me your plan first and wait for my OK before writing code.",
      tip: "You own the design, the logic and the layout. The AI owns typing the code. You both own testing.",
    },
    {
      type: "points",
      heading: "The build loop",
      items: [
        { title: "Design", body: "Decide what it does and how it looks, on paper first. This is your job." },
        { title: "Prompt one small stage", body: "One screen or one feature at a time. Never \"build the whole app\"." },
        { title: "Review", body: "Read what changed before you approve it. Ask about anything you don't understand." },
        { title: "Test", body: "Run it and try to break it: empty inputs, wrong inputs, no internet." },
        { title: "Next stage", body: "Only when this one works. Small working steps beat one big broken leap." },
      ],
    },
    {
      type: "anatomy",
      heading: "Anatomy of a good build prompt",
      parts: [
        { label: "Goal", text: "A chore tracker for my hostel room so nobody argues about whose turn it is." },
        { label: "Users", text: "4 room-mates, on their phones, not technical." },
        { label: "V1 features", text: "See this week's chores, tick them off, rotate them every Monday." },
        { label: "Out of scope", text: "No accounts, no notifications, no payments. Maybe later." },
        { label: "Tech", text: "A simple web app, no server, data saved in the browser." },
        { label: "Layout", text: "One page: a grid of days × room-mates, an Add chore button at the bottom." },
        { label: "Build order", text: "Layout with sample data → add and tick chores → weekly rotation." },
        { label: "How to work", text: "Show me the plan first and wait for my approval. Then build one stage at a time and tell me how to test each one." },
      ],
      note: "Notice \"Out of scope\": telling the AI what NOT to build is just as important as what to build.",
    },
    {
      type: "beforeAfter",
      task: "Starting an app with an AI coding tool",
      bad: {
        prompt: "make me a to-do app",
        result: `Sure! Here's a complete to-do app in a single file:

\`\`\`html
<!DOCTYPE html>
<html>
<head><title>Todo</title>
<style>/* 220 lines of CSS */</style>
</head>
<body>
<!-- 180 lines of HTML -->
<script>/* 400 lines of JavaScript */</script>
</body>
</html>
\`\`\`

It includes adding and deleting tasks, categories, due dates, priorities, dark mode, drag-and-drop reordering, local storage and a statistics page. Let me know if you'd like any changes!`,
      },
      good: {
        prompt:
          "I want a chore tracker for my 4 hostel room-mates (non-technical, on phones). V1: see this week's chores, tick them off, rotate every Monday. Out of scope: accounts, notifications. Simple web app, data saved in the browser.\n\nShow me the plan first: files, data and main parts. Wait for my approval before writing any code. Then build it in small stages.",
        result: `**Plan**
1. **Files:** \`index.html\`, \`style.css\`, \`app.js\`
2. **Data:** a list of chores \`{ name, person, day, done }\`, saved in the browser
3. **Screen:** one page with a week grid (days × room-mates) and an Add chore form

**Build order**
- **Stage 1:** static layout with sample chores, so you can check the look
- **Stage 2:** add and tick chores, saved between visits
- **Stage 3:** rotate chores every Monday

Shall I start with Stage 1?`,
      },
      added: ["who it's for", "v1 only", "out of scope", "plan first", "small stages"],
      why:
        "The vague prompt got a huge app nobody asked for, all at once and impossible to review. The good one got a short plan you can check and correct before a single line of code exists.",
    },
    {
      type: "points",
      heading: "Before you approve any code",
      items: [
        { title: "Does it run?", body: "Actually run it. \"It should work\" isn't the same as working." },
        { title: "Only what you asked?", body: "Check it didn't quietly change or delete other parts." },
        { title: "Can you explain it?", body: "If you can't explain a part, ask. You'll have to debug it later." },
        { title: "Edge cases", body: "Empty lists, wrong input, slow or no internet." },
        { title: "No secrets in code", body: "API keys and passwords never go in the code or in GitHub." },
      ],
    },
    {
      type: "template",
      heading: "Ask it to review its own code",
      intro: "Paste this after the AI finishes a stage. It's surprisingly good at criticising its own work when asked.",
      text: "Review the code you just wrote like a strict senior developer:\n1. Bugs or edge cases that would break it\n2. Security problems (secrets in code, unsafe input)\n3. Anything more complicated than it needs to be\nList the problems first, most serious first. Don't change any code until I say so.",
    },
    {
      type: "text",
      heading: "This app was built this way",
      body: [
        "PromptLab itself was built with exactly this loop. I designed the six stages, the lessons and the look, then wrote a build prompt for Claude Code that asked for a plan first.",
        "It built the app in 7 small stages. After each one I ran it, checked what changed, asked questions, and only then approved the next step. The AI typed the code; the decisions were mine.",
      ],
    },

    /* ================= PART 3: capstone ================= */
    {
      type: "section",
      title: "Capstone: your build prompt",
      intro: "Time to use everything. Think of a small app you'd actually want, and write the prompt you'd give an AI coding tool.",
    },
    {
      type: "capstone",
      intro:
        "Replace every [bracket] with your own idea. Keep v1 small: 3 features is plenty. Then press Get feedback and the AI will check it against the 6 points of a good build prompt. Your draft is saved as you type.",
      saveAs: "s6-capstone",
      skeleton:
        "GOAL: [one sentence: what the app does and why]\n\nUSERS: [who uses it, on what device, and what they're trying to do]\n\nV1 FEATURES:\n- [feature 1]\n- [feature 2]\n- [feature 3]\n\nOUT OF SCOPE (for now): [what you will NOT build yet]\n\nTECH: [web app / mobile / desktop, and any tools or limits]\n\nLAYOUT: [describe the main screen]\n\nBUILD ORDER: [stage 1] → [stage 2] → [stage 3]\n\nHOW TO WORK: Show me the plan first (files, data, main parts) and wait for my approval. Then build one stage at a time, and after each stage tell me how to run and test it.",
    },
    {
      type: "text",
      body: [
        "When you're happy with it, copy it into an AI coding tool and start building. Remember the loop: plan first, small stages, review, test.",
      ],
    },
    {
      type: "checkpoint",
      requires: "s6-capstone",
      requiresText: "Get feedback on your build prompt above to complete the course.",
      title: "Course complete",
      text: "You started by asking what a prompt even is. Now you can write clear briefs, steer with the right words, handle long context, judge and fix prompts, check answers, and direct an AI to build real things. Go make something.",
    },
  ],
};
