const classes = ["LKG", "UKG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];

const navItems = [
  ["dashboard", "Dashboard"],
  ["classes", "Class repository"],
  ["planner", "Lesson plan"],
  ["task", "Task analysis"],
  ["rubrics", "Evaluation"],
  ["announcements", "Announcements"]
];

const classBands = [
  {
    key: "LKG-UKG",
    title: "Foundational",
    detail: "Phonics, listening, picture reading, vocabulary, rhymes, storytelling, fine-motor writing readiness."
  },
  {
    key: "1-5",
    title: "Primary",
    detail: "Reading fluency, grammar basics, sentence building, comprehension, recitation, guided writing."
  },
  {
    key: "6-8",
    title: "Middle",
    detail: "Literature response, paragraphing, grammar application, speaking tasks, vocabulary in context."
  },
  {
    key: "9-12",
    title: "Senior",
    detail: "CBSE-aligned reading, writing formats, literary analysis, inference, evaluation, and board practice."
  }
];

const folders = [
  ["Syllabus and pacing", "Annual syllabus, month-wise split-up, chapter order, bridge plans."],
  ["Lesson plans", "Reusable plans with objectives, activities, assessment, and reflection."],
  ["Task analysis", "Step-by-step support for skills, remedial teaching, and inclusive classrooms."],
  ["Worksheets", "Practice sheets by skill, chapter, grammar topic, and difficulty level."],
  ["Rubrics", "Common evaluation standards for writing, speaking, recitation, notebooks, projects."],
  ["Question bank", "MCQs, short answers, long answers, HOTS, competency-based questions."],
  ["Reading resources", "Passages, reading lists, poems, prose extracts, library recommendations."],
  ["Faculty records", "Meeting notes, coordinator instructions, substitution work, circular drafts."]
];

const defaultAnnouncements = [
  {
    title: "Welcome to DPS English Hub",
    audience: "All English faculty",
    message: "Use this workspace to prepare class-wise English resources, lesson plans, task analysis, rubrics, and faculty notices.",
    date: "2026-05-01"
  }
];

const state = {
  announcements: loadAnnouncements(),
  installPrompt: null
};

function loadAnnouncements() {
  const stored = localStorage.getItem("dps-english-announcements");
  return stored ? JSON.parse(stored) : defaultAnnouncements;
}

function saveAnnouncements() {
  localStorage.setItem("dps-english-announcements", JSON.stringify(state.announcements));
}

function setupNavigation() {
  const nav = document.querySelector("#navList");
  nav.innerHTML = navItems.map(([id, label]) => `<button type="button" data-view="${id}">${label}</button>`).join("");
  nav.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-view]");
    if (!button) return;
    showView(button.dataset.view);
  });
  showView("dashboard");
}

function showView(view) {
  document.querySelectorAll(".view").forEach((element) => element.classList.remove("active-view"));
  document.querySelector(`#${view}View`).classList.add("active-view");
  document.querySelectorAll(".nav-list button").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  document.querySelector("#pageTitle").textContent = navItems.find(([id]) => id === view)?.[1] || "Dashboard";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function fillClassSelects() {
  document.querySelectorAll("select[name='className'], #classSelect").forEach((select) => {
    select.innerHTML = classes.map((className) => `<option>${className}</option>`).join("");
  });
  document.querySelector("#classSelect").value = "Class 10";
}

function renderDashboard() {
  document.querySelector("#bandGrid").innerHTML = classBands.map((band) => `
    <article class="band-card">
      <b>${band.key}</b>
      <div>
        <strong>${band.title}</strong>
        <p>${band.detail}</p>
      </div>
    </article>
  `).join("");
}

function renderClassOverview() {
  const className = document.querySelector("#classSelect").value;
  const band = getBand(className);
  const focus = {
    Foundational: ["Sound recognition", "Listening response", "Picture vocabulary", "Rhymes and oral confidence"],
    Primary: ["Reading fluency", "Grammar in use", "Guided writing", "Recitation and comprehension"],
    Middle: ["Textual response", "Paragraph development", "Vocabulary in context", "Speaking and listening"],
    Senior: ["CBSE reading skills", "Writing formats", "Literary analysis", "Inference and evaluation"]
  }[band.title];

  document.querySelector("#classOverview").innerHTML = `
    <article class="class-card">
      <strong>${className} English Workspace</strong>
      <p>${band.detail}</p>
    </article>
    ${focus.map((item) => `<article class="class-card"><strong>${item}</strong><p>Maintain plans, practice material, assessment evidence, and reflections for this area.</p></article>`).join("")}
  `;
}

function renderResources() {
  document.querySelector("#resourceList").innerHTML = folders.map(([title, detail]) => `
    <article class="resource-item">
      <strong>${title}</strong>
      <p>${detail}</p>
    </article>
  `).join("");
}

function renderAnnouncements() {
  const markup = state.announcements.map((item, index) => `
    <article class="announcement-item">
      <strong>${item.title}</strong>
      <p>${item.message}</p>
      <p>${item.audience} · ${item.date}</p>
      ${index > 0 ? `<button class="ghost-button" data-delete-announcement="${index}">Remove</button>` : ""}
    </article>
  `).join("");

  document.querySelector("#announcementList").innerHTML = markup;
  document.querySelector("#announcementBoard").innerHTML = markup;
  document.querySelector("#noticeCount").textContent = state.announcements.length;
}

function getBand(className) {
  if (["LKG", "UKG"].includes(className)) return classBands[0];
  const numeric = Number(className.replace("Class ", ""));
  if (numeric <= 5) return classBands[1];
  if (numeric <= 8) return classBands[2];
  return classBands[3];
}

function lessonPlan({ className, topic, periods, focus }) {
  return `LESSON PLAN
Class: ${className}
Topic: ${topic}
Duration: ${periods} period(s)
Learning focus: ${focus}

Learning Objectives
- Students will understand the key idea or skill connected with "${topic}".
- Students will use English accurately through reading, writing, speaking, or listening tasks.
- Students will respond with evidence, examples, and appropriate vocabulary.

Previous Knowledge
- Begin with a short warm-up question connected to students' experiences.
- Review two or three familiar words, ideas, or grammar points needed for the lesson.

Teaching Learning Material
- Textbook or selected passage
- Board or smart board
- Vocabulary list
- Worksheet or exit ticket

Classroom Flow
1. Starter: 5-minute question, image prompt, or quick oral response.
2. Teacher input: introduce the main concept with examples.
3. Guided practice: solve or discuss two examples with the class.
4. Collaborative task: pair or group activity using the target skill.
5. Independent response: short written or oral output by each student.

Differentiated Support
- Support: provide sentence starters, word bank, and model answer.
- Core: ask students to explain answers with textual evidence.
- Extension: ask students to compare, infer, justify, or create a new response.

Assessment
- Observe participation and accuracy during discussion.
- Check notebook or worksheet response.
- Use one exit question to confirm understanding.

Homework
- Write five to eight lines or answer three questions based on "${topic}".

Teacher Reflection
- What worked well?
- Which students need additional support?
- What should be revised before the next period?`;
}

function taskAnalysis({ className, skill, support }) {
  return `TASK ANALYSIS
Class: ${className}
Skill: ${skill}
Support level: ${support}

Skill Goal
- Students will complete the task independently with clarity, accuracy, and confidence.

Step-by-Step Teaching
1. Model the task once while thinking aloud.
2. Identify the success criteria in simple language.
3. Break the task into small actions.
4. Let students practise one action at a time.
5. Give immediate feedback on one improvement point.
6. Move from guided practice to independent performance.
7. Record evidence in notebook, worksheet, audio, or teacher observation.

Teacher Prompts
- What is the first thing you need to notice?
- Which word, line, or example supports your answer?
- Can you improve the sentence for clarity?
- What will make this response complete?

Support Tools
- Word bank
- Sentence starters
- Model response
- Peer rehearsal
- Checklist before submission

Success Indicators
- Student follows the sequence without repeated prompting.
- Student uses suitable vocabulary and sentence structure.
- Student can explain or correct one part of the work.`;
}

function rubric({ type, marks }) {
  const m = Number(marks);
  const parts = [
    ["Content and understanding", Math.round(m * 0.3)],
    ["Organization and development", Math.round(m * 0.2)],
    ["Language accuracy", Math.round(m * 0.2)],
    ["Expression and style", Math.round(m * 0.15)],
    ["Presentation or task completion", m - Math.round(m * 0.3) - Math.round(m * 0.2) - Math.round(m * 0.2) - Math.round(m * 0.15)]
  ];

  return `EVALUATION RUBRIC
Assessment type: ${type}
Total marks: ${m}

${parts.map(([label, value]) => `${label}: ${value} marks
- Excellent: accurate, complete, independent, and well expressed.
- Good: mostly accurate with minor gaps in detail or expression.
- Developing: shows partial understanding and needs teacher support.
- Beginning: incomplete response; requires reteaching or guided practice.`).join("\n\n")}

Teacher Note
- Give one strength and one next step with every evaluated task.
- For formative work, allow correction and resubmission where possible.
- Keep samples of high, middle, and developing responses for moderation.`;
}

function setupForms() {
  document.querySelector("#lessonForm").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#lessonOutput").textContent = lessonPlan(Object.fromEntries(new FormData(event.currentTarget)));
  });

  document.querySelector("#taskForm").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#taskOutput").textContent = taskAnalysis(Object.fromEntries(new FormData(event.currentTarget)));
  });

  document.querySelector("#rubricForm").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#rubricOutput").textContent = rubric(Object.fromEntries(new FormData(event.currentTarget)));
  });

  document.querySelector("#announcementForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.announcements.unshift({
      ...data,
      date: new Date().toISOString().slice(0, 10)
    });
    saveAnnouncements();
    renderAnnouncements();
    event.currentTarget.reset();
  });
}

function setupActions() {
  document.querySelector("#classSelect").addEventListener("change", renderClassOverview);
  document.querySelector("#printBtn").addEventListener("click", () => window.print());
  document.querySelector("#newAnnouncementBtn").addEventListener("click", () => showView("announcements"));
  document.querySelector("#installBtn").addEventListener("click", installApp);

  document.body.addEventListener("click", async (event) => {
    const jumpButton = event.target.closest("[data-jump]");
    if (jumpButton) {
      showView(jumpButton.dataset.jump);
    }

    const copyButton = event.target.closest("[data-copy]");
    if (copyButton) {
      const source = document.querySelector(`#${copyButton.dataset.copy}`);
      await navigator.clipboard.writeText(source.textContent);
      copyButton.textContent = "Copied";
      showToast("Copied to clipboard.");
      setTimeout(() => copyButton.textContent = "Copy", 1200);
    }

    const deleteButton = event.target.closest("[data-delete-announcement]");
    if (deleteButton) {
      state.announcements.splice(Number(deleteButton.dataset.deleteAnnouncement), 1);
      saveAnnouncements();
      renderAnnouncements();
      showToast("Announcement removed.");
    }
  });
}

function setupInstallSupport() {
  const installButton = document.querySelector("#installBtn");

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.installPrompt = event;
    installButton.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    state.installPrompt = null;
    installButton.hidden = true;
    showToast("DPS English Hub has been installed.");
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      showToast("Offline install support starts after hosting the app online.");
    });
  }
}

async function installApp() {
  if (!state.installPrompt) {
    showToast("Install option appears after the app is opened from an online HTTPS link.");
    return;
  }

  state.installPrompt.prompt();
  await state.installPrompt.userChoice;
  state.installPrompt = null;
  document.querySelector("#installBtn").hidden = true;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

function seedOutputs() {
  document.querySelector("#lessonOutput").textContent = lessonPlan({
    className: "Class 10",
    topic: "A Letter to God",
    periods: 2,
    focus: "Literature appreciation"
  });
  document.querySelector("#taskOutput").textContent = taskAnalysis({
    className: "Class 6",
    skill: "Writing a paragraph",
    support: "Regular classroom support"
  });
  document.querySelector("#rubricOutput").textContent = rubric({
    type: "Creative writing",
    marks: 20
  });
}

setupNavigation();
fillClassSelects();
renderDashboard();
renderResources();
renderClassOverview();
renderAnnouncements();
setupForms();
setupActions();
setupInstallSupport();
seedOutputs();
