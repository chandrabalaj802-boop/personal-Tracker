/* ==========================================================================
   My Personal Learning Tracker — Application Logic
   Tracker data is stored in the signed-in user's Supabase account.
   ========================================================================== */

const BASE_STORAGE_KEY = "my_personal_learning_tracker_v1";

function getStorageKey() {
  return BASE_STORAGE_KEY;
}

// Exact 28-day Python roadmap from specification
const PYTHON_28_TOPICS = [
  "Variables and input",
  "Operators",
  "If-else",
  "For loop",
  "While loop",
  "Strings",
  "Revision",
  "Strings and string methods",
  "Lists",
  "Tuples and sets",
  "Dictionaries",
  "Functions",
  "Arguments, return, scope, lambda",
  "Mini project - Contact book",
  "List and dictionary comprehensions",
  "Modules and packages",
  "File handling",
  "Exception handling",
  "JSON and CSV",
  "Recursion",
  "Mini project - Expense tracker with file storage",
  "Classes and objects",
  "Constructors and methods",
  "Inheritance and polymorphism",
  "Encapsulation and abstraction",
  "Iterators, generators, decorators",
  "Virtual environment, pip, APIs",
  "Final project - Library management system"
];

const PREVIOUS_PYTHON_WEEK_ONE_TOPICS = [
  "Setup, print, comments",
  "Variables and data types",
  "Input and type conversion",
  "Operators",
  "if, elif, else",
  "for and while loops",
  "Mini project - Number guessing game"
];

const PYTHON_WEEK_ONE_EXERCISES = {
  1: [
    { type: "basic", question: "Ask for a name and age, then print a sentence containing both.", hint: "Use input() twice and include both values in an f-string." },
    { type: "medium", question: "Read two numbers and print their sum, difference, product, and quotient.", hint: "Convert each input to float before doing arithmetic." },
    { type: "interview", question: "Read two values and swap them without using a third variable.", hint: "Python supports simultaneous assignment." },
    { type: "theory", question: "What is a variable, and what type of value does input() return?", hint: "Think about names that refer to values and text entered at the prompt." }
  ],
  2: [
    { type: "basic", question: "Read a number and print its square and remainder when divided by 3.", hint: "Use ** for the square and % for the remainder." },
    { type: "medium", question: "Read a number of minutes and convert it to hours and remaining minutes.", hint: "Use // for whole hours and % for leftover minutes." },
    { type: "interview", question: "Read an integer and report whether it is divisible by both 3 and 5.", hint: "Combine two modulo checks with and." },
    { type: "theory", question: "How do arithmetic, comparison, and logical operators differ?", hint: "Compare the values each operator category produces." }
  ],
  3: [
    { type: "basic", question: "Read an integer and print whether it is positive, negative, or zero.", hint: "Use if, elif, and else to cover all three cases." },
    { type: "medium", question: "Read a year and determine whether it is a leap year.", hint: "A leap year is divisible by 400, or divisible by 4 but not by 100." },
    { type: "interview", question: "Print FizzBuzz from 1 to 30: use Fizz for multiples of 3, Buzz for 5, and FizzBuzz for both.", hint: "Check divisibility by both 3 and 5 before checking either one alone." },
    { type: "theory", question: "When should you use if, elif, and else in a conditional?", hint: "Consider how Python chooses which branch to run." }
  ],
  4: [
    { type: "basic", question: "Use a for loop to print the integers from 1 through 10.", hint: "The stop value in range() is excluded." },
    { type: "medium", question: "Read n and use a for loop to calculate the sum from 1 through n.", hint: "Start a running total at zero before the loop." },
    { type: "interview", question: "Read an integer and determine whether it is prime using a for loop.", hint: "You only need to test divisors up to the square root of the number." },
    { type: "theory", question: "What values does range(start, stop, step) produce?", hint: "Pay attention to whether stop is included." }
  ],
  5: [
    { type: "basic", question: "Use a while loop to print a countdown from 5 to 1.", hint: "Decrease the counter each time through the loop." },
    { type: "medium", question: "Keep asking for numbers until the user enters 0, then print their total.", hint: "Update both the total and the sentinel-controlled loop condition." },
    { type: "interview", question: "Read a positive integer and reverse its digits using a while loop.", hint: "Use % 10 to get the last digit and // 10 to remove it." },
    { type: "theory", question: "What can cause a while loop to run forever, and how can you prevent it?", hint: "Check that the loop condition can eventually become false." }
  ],
  6: [
    { type: "basic", question: "Read a sentence and print its character count and uppercase version.", hint: "Try len() and the string upper() method." },
    { type: "medium", question: "Count how many vowels appear in a sentence, ignoring letter case.", hint: "Normalize the text and test each character against a vowel string." },
    { type: "interview", question: "Return the first character in a string that appears only once; report when none exists.", hint: "Count characters first, then scan the original string in order." },
    { type: "theory", question: "Are Python strings mutable? What does slicing return?", hint: "Consider whether changing one character modifies the original string." }
  ],
  7: [
    { type: "basic", question: "Read three numbers and print their sum, average, and largest value.", hint: "Combine numeric conversion, arithmetic, and max()." },
    { type: "medium", question: "Read a sentence and build a dictionary containing the count of each word.", hint: "Split the sentence into words and increment a dictionary count." },
    { type: "interview", question: "Given a list of integers, find the second-largest distinct value without sorting.", hint: "Track the largest and second-largest values in one pass." },
    { type: "theory", question: "Explain how variables, operators, conditionals, loops, and strings can work together in a program.", hint: "Describe a small program that reads text, makes a decision, and repeats work." }
  ]
};

function createPythonExercises(day, topic) {
  const weekOne = PYTHON_WEEK_ONE_EXERCISES[day];
  const prompts = weekOne || [
    { type: "basic", question: `Write a small program using ${topic}.`, hint: "Start with a short example that demonstrates the topic." },
    { type: "medium", question: `Solve a practical problem that uses ${topic}.`, hint: "Break the problem into input, processing, and output." },
    { type: "interview", question: `Solve an interview-style challenge involving ${topic}.`, hint: "Consider edge cases before choosing your approach." },
    { type: "theory", question: `Explain the main ideas in ${topic} and when you would use them.`, hint: "Use a small example to make the explanation concrete." }
  ];

  return prompts.map((exercise) => ({
    ...exercise,
    githubLink: "",
    done: false,
    completedDate: ""
  }));
}

// Exact 6-month roadmap from specification
const SIX_MONTH_DEFAULTS = [
  { id: 1, month: "Month 1", title: "Python", notes: "", progress: 0 },
  { id: 2, month: "Month 2", title: "Python Advanced + DSA", notes: "", progress: 0 },
  { id: 3, month: "Month 3", title: "HTML + CSS + JavaScript", notes: "", progress: 0 },
  { id: 4, month: "Month 4", title: "Django + REST API", notes: "", progress: 0 },
  { id: 5, month: "Month 5", title: "SQL + Full Stack Integration", notes: "", progress: 0 },
  { id: 6, month: "Month 6", title: "Projects + Deployment", notes: "", progress: 0 }
];

// Get local calendar date string YYYY-MM-DD
function getTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function createDefaultProjectSchedule() {
  return Array.from({ length: 12 }, (_, index) => {
    const week = (index + 1) * 2;
    return {
      id: `week-${String(week).padStart(2, "0")}`,
      week,
      name: "",
      status: "Planned",
      githubLink: "",
      demoLink: ""
    };
  });
}

// Create clean default state with zero fake data
function createDefaultState() {
  return {
    settings: {
      userName: "Learner",
      profilePhoto: "",
      dailyHoursGoal: 2,
      dailyTasksGoal: 3,
      collegeLeaveStart: "",
      collegeLeaveEnd: "",
      timetableTemplates: []
    },
    pythonDays: PYTHON_28_TOPICS.map((topic, idx) => ({
      day: idx + 1,
      topic,
      isMiniProject: topic.toLowerCase().includes("mini project") || topic.toLowerCase().includes("final project"),
      exercises: createPythonExercises(idx + 1, topic),
      checklist: {
        learn: false,
        problems: false,
        revision: false
      },
      // Store YYYY-MM-DD when each checklist item is checked for accurate streak tracking
      completedDates: {
        learn: "",
        problems: "",
        revision: ""
      },
      actualHours: 0,
      hoursDate: ""
    })),
    dailyTasks: [],
    holidays: [],
    certificates: [],
    roadmap: SIX_MONTH_DEFAULTS.map((m) => ({ ...m })),
    projects: [],
    projectSchedule: createDefaultProjectSchedule(),
    linkedinDrafts: { wednesday: "", sunday: "" },
    pythonHoursLog: {}
  };
}

function normalizeState(parsed) {
  const saved = parsed && typeof parsed === "object" ? parsed : {};
  const def = createDefaultState();
  const savedPythonDays = Array.isArray(saved.pythonDays) && saved.pythonDays.length === 28
    ? saved.pythonDays
    : def.pythonDays;
  const savedLinkedInDrafts = saved.linkedinDrafts && typeof saved.linkedinDrafts === "object"
    ? saved.linkedinDrafts
    : {};
  return {
    ...def,
    ...saved,
    settings: { ...def.settings, ...(saved.settings || {}) },
    pythonDays: savedPythonDays.map((day, index) => {
      const defaultDay = def.pythonDays[index];
      const previousTopic = PREVIOUS_PYTHON_WEEK_ONE_TOPICS[index];
      const topic = index < 7 && day.topic === previousTopic
        ? defaultDay.topic
        : day.topic || defaultDay.topic;
      const defaultExercises = createPythonExercises(day.day || index + 1, topic);
      const exercises = Array.isArray(day.exercises) && day.exercises.length === 4
        ? day.exercises.map((exercise, exerciseIndex) => ({
          ...defaultExercises[exerciseIndex],
          ...exercise
        }))
        : defaultExercises;
      return {
        ...defaultDay,
        ...day,
        topic,
        exercises,
        checklist: { ...defaultDay.checklist, ...(day.checklist || {}) },
        completedDates: { ...defaultDay.completedDates, ...(day.completedDates || {}) }
      };
    }),
    dailyTasks: Array.isArray(saved.dailyTasks) ? saved.dailyTasks : [],
    holidays: Array.isArray(saved.holidays) ? saved.holidays : [],
    certificates: Array.isArray(saved.certificates) ? saved.certificates : [],
    roadmap: Array.isArray(saved.roadmap) && saved.roadmap.length ? saved.roadmap : def.roadmap,
    projects: Array.isArray(saved.projects) ? saved.projects : [],
    projectSchedule: Array.isArray(saved.projectSchedule)
      ? saved.projectSchedule.map((project) => ({
        ...(def.projectSchedule.find((item) => item.id === project.id) || {}),
        ...project
      }))
      : def.projectSchedule,
    linkedinDrafts: {
      wednesday: typeof savedLinkedInDrafts.wednesday === "string" ? savedLinkedInDrafts.wednesday : "",
      sunday: typeof savedLinkedInDrafts.sunday === "string" ? savedLinkedInDrafts.sunday : ""
    },
    pythonHoursLog: saved.pythonHoursLog || {}
  };
}

let state = createDefaultState();
let activeSession = null;
let persistenceReady = false;
let hasCloudState = false;
let saveTimer = null;
let saveQueue = Promise.resolve();
let lastPersistenceError = "";

function showSyncStatus(message, type = "info") {
  const status = document.getElementById("syncStatus");
  if (!status) return;
  status.textContent = message;
  status.className = `sync-status ${type}`;
  status.hidden = !message;
}

function saveState() {
  if (!persistenceReady || !activeSession) return;
  showSyncStatus("Saving your tracker…", "info");
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    persistCurrentState();
  }, 300);
}

function persistCurrentState() {
  if (!persistenceReady || !activeSession) return saveQueue;
  const snapshot = JSON.parse(JSON.stringify(state));
  const ownerId = activeSession.user.id;
  saveQueue = saveQueue
    .then(() => {
      if (!persistenceReady || activeSession?.user.id !== ownerId) return;
      return window.supabase.data.saveTrackerState(snapshot);
    })
    .then(() => {
      lastPersistenceError = "";
      hasCloudState = true;
      if (persistenceReady && activeSession?.user.id === ownerId) showSyncStatus("All changes saved", "success");
    })
    .catch((error) => {
      lastPersistenceError = error.message;
      if (persistenceReady && activeSession?.user.id === ownerId) {
        showSyncStatus(`Could not save changes: ${error.message}`, "error");
      }
    });
  return saveQueue;
}

window.flushTrackerSave = async function () {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
    persistCurrentState();
  } else if (lastPersistenceError) {
    persistCurrentState();
  }
  await saveQueue;
  return lastPersistenceError;
};
let activeSection = "dashboard";
let searchQuery = "";
let dashboardGraphMode = "daily";
let pythonFilter = "all";
let selectedDailyDate = getTodayISO();
let holidayFilter = "all";
let calendarCursor = new Date();
let uiFeedback = { certError: "", settingsMsg: "", linkedinMsg: "" };

window.startTracker = async function (session) {
  activeSession = session;
  persistenceReady = false;
  lastPersistenceError = "";
  const savedState = await window.supabase.data.loadTrackerState();
  hasCloudState = savedState !== null;
  const hasLegacyState = !hasCloudState && Boolean(localStorage.getItem(getStorageKey()));
  state = normalizeState(savedState);
  persistenceReady = true;
  document.getElementById("appScreen").style.display = "flex";
  showSyncStatus(hasLegacyState ? "Previous browser data is available to import from Settings." : "");
  switchSection("dashboard");
};

window.stopTracker = function () {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
  persistenceReady = false;
  hasCloudState = false;
  activeSession = null;
  state = createDefaultState();
  document.getElementById("appScreen").style.display = "none";
  showSyncStatus("");
};

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Calculate hours difference between two HH:MM strings
function calcTimeDiffHours(startTime, endTime) {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  const diffMins = (eh * 60 + em) - (sh * 60 + sm);
  return diffMins > 0 ? Number((diffMins / 60).toFixed(2)) : 0;
}

// ==========================================================================
// Metrics & Streak Calculations (100% Real Data)
// ==========================================================================
function getPythonDayProgress(dayObj) {
  const exercises = Array.isArray(dayObj.exercises) ? dayObj.exercises : [];
  const doneCount = exercises.filter((exercise) => exercise.done).length;
  const total = exercises.length || 4;
  return {
    doneCount,
    total,
    pct: Math.round((doneCount / total) * 100),
    status: doneCount === total ? "Completed" : doneCount > 0 ? "In Progress" : "Pending"
  };
}

function getAllCompletedActivityDates() {
  const dates = new Set();

  state.pythonDays.forEach((d) => {
    Object.values(d.completedDates || {}).forEach((dt) => {
      if (dt) dates.add(dt);
    });
    (d.exercises || []).forEach((exercise) => {
      if (exercise.done && exercise.completedDate) dates.add(exercise.completedDate);
    });
  });

  state.dailyTasks.forEach((t) => {
    if (t.completed && t.date) {
      dates.add(t.date);
    }
  });

  return dates;
}

// Streak counts consecutive calendar dates with at least one completed task
function calculateStreak() {
  const activeDates = getAllCompletedActivityDates();
  if (activeDates.size === 0) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const toISO = (dt) => {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const cursor = new Date(today);
  if (!activeDates.has(toISO(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!activeDates.has(toISO(cursor))) return 0;
  }

  let streak = 0;
  while (activeDates.has(toISO(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function getMetrics() {
  const today = getTodayISO();

  let pyChecklistDone = 0;
  const pyChecklistTotal = state.pythonDays.reduce((total, day) => total + (day.exercises || []).length, 0);
  let pyCompletedDays = 0;
  let pyHours = 0;

  state.pythonDays.forEach((d) => {
    const prog = getPythonDayProgress(d);
    pyChecklistDone += prog.doneCount;
    if (prog.doneCount === prog.total) pyCompletedDays += 1;
    pyHours += Number(d.actualHours) || 0;
  });

  const pythonPct = Math.round((pyChecklistDone / pyChecklistTotal) * 100);
  const codingExercises = state.pythonDays.flatMap((day) => day.exercises || [])
    .filter((exercise) => exercise.type !== "theory");
  const codingTasksSolved = codingExercises.filter((exercise) => exercise.done).length;

  const todayDailyTasks = state.dailyTasks.filter((t) => t.date === today);
  const todayDailyDone = todayDailyTasks.filter((t) => t.completed).length;
  const todayDailyPending = todayDailyTasks.filter((t) => !t.completed).length;

  let pyTasksDoneToday = 0;
  state.pythonDays.forEach((d) => {
    Object.values(d.completedDates || {}).forEach((dt) => {
      if (dt === today) pyTasksDoneToday += 1;
    });
    (d.exercises || []).forEach((exercise) => {
      if (exercise.done && exercise.completedDate === today) pyTasksDoneToday += 1;
    });
  });

  const todayCompletedTasks = todayDailyDone + pyTasksDoneToday;
  const pendingPythonTasks = pyChecklistTotal - pyChecklistDone;
  const pendingTasks = todayDailyPending + pendingPythonTasks;

  const dailyHoursTotal = state.dailyTasks.reduce((sum, t) => sum + (Number(t.actualHours) || 0), 0);
  const holidayStudyHours = state.holidays.reduce(
    (sum, h) => sum + (h.studyStatus === "studied" ? Number(h.studyHours) || 0 : 0),
    0
  );
  const totalStudyHours = Number((pyHours + dailyHoursTotal + holidayStudyHours).toFixed(1));

  const roadmapAvg = state.roadmap.length
    ? state.roadmap.reduce((s, m) => s + (Number(m.progress) || 0), 0) / state.roadmap.length
    : 0;
  const overallProgress = Math.round((pythonPct + roadmapAvg) / 2);

  const tasksGoal = Math.max(1, Number(state.settings.dailyTasksGoal) || 3);
  const todayGoalPct = Math.min(100, Math.round((todayCompletedTasks / tasksGoal) * 100));

  return {
    today,
    pythonPct,
    pyCompletedDays,
    pyChecklistDone,
    pyChecklistTotal,
    codingTasksSolved,
    codingTasksTotal: codingExercises.length,
    pyHours: Number(pyHours.toFixed(1)),
    dailyHoursTotal: Number(dailyHoursTotal.toFixed(1)),
    todayDailyTasks,
    todayDailyDone,
    todayCompletedTasks,
    pendingTasks,
    totalStudyHours,
    overallProgress,
    todayGoalPct,
    streak: calculateStreak()
  };
}

function getActivityByDateMap() {
  const map = {};
  const ensure = (dt) => {
    if (!map[dt]) map[dt] = { hours: 0, tasks: 0 };
  };

  state.pythonDays.forEach((d) => {
    Object.values(d.completedDates || {}).forEach((dt) => {
      if (dt) {
        ensure(dt);
        map[dt].tasks += 1;
      }
    });
    (d.exercises || []).forEach((exercise) => {
      if (!exercise.done || !exercise.completedDate) return;
      ensure(exercise.completedDate);
      map[exercise.completedDate].tasks += 1;
    });
  });

  Object.entries(state.pythonHoursLog || {}).forEach(([dt, hrs]) => {
    if (dt && Number(hrs) > 0) {
      ensure(dt);
      map[dt].hours += Number(hrs);
    }
  });

  state.dailyTasks.forEach((t) => {
    if (!t.date) return;
    ensure(t.date);
    if (t.completed) map[t.date].tasks += 1;
    map[t.date].hours += Number(t.actualHours) || 0;
  });

  state.holidays.forEach((h) => {
    if (h.date && h.studyStatus === "studied" && Number(h.studyHours) > 0) {
      ensure(h.date);
      map[h.date].hours += Number(h.studyHours);
    }
  });

  return map;
}

function buildGraphSeries(mode) {
  const map = getActivityByDateMap();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const toISO = (dt) => {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  if (mode === "daily") {
    const items = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const iso = toISO(d);
      const entry = map[iso] || { hours: 0, tasks: 0 };
      const label = d.toLocaleDateString("en-US", { weekday: "short" });
      items.push({ label, hours: Number(entry.hours.toFixed(1)), tasks: entry.tasks });
    }
    return items;
  }

  if (mode === "weekly") {
    const items = [];
    for (let w = 3; w >= 0; w--) {
      let hours = 0;
      let tasks = 0;
      for (let dOffset = 0; dOffset < 7; dOffset++) {
        const d = new Date(today);
        d.setDate(today.getDate() - (w * 7 + dOffset));
        const entry = map[toISO(d)];
        if (entry) {
          hours += entry.hours;
          tasks += entry.tasks;
        }
      }
      items.push({
        label: w === 0 ? "This Wk" : `${w}w ago`,
        hours: Number(hours.toFixed(1)),
        tasks
      });
    }
    return items;
  }

  const items = [];
  for (let m = 5; m >= 0; m--) {
    const d = new Date(today.getFullYear(), today.getMonth() - m, 1);
    const prefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    let hours = 0;
    let tasks = 0;
    Object.entries(map).forEach(([dt, entry]) => {
      if (dt.startsWith(prefix)) {
        hours += entry.hours;
        tasks += entry.tasks;
      }
    });
    items.push({
      label: d.toLocaleDateString("en-US", { month: "short" }),
      hours: Number(hours.toFixed(1)),
      tasks
    });
  }
  return items;
}

function renderBarChartSVG(series, accentColor = "#C9A45C") {
  const maxVal = Math.max(1, ...series.map((s) => Math.max(s.hours, s.tasks * 0.5)));
  const width = 520;
  const height = 148;
  const padX = 26;
  const chartBottom = 120;
  const chartTop = 22;
  const usableH = chartBottom - chartTop;
  const step = (width - padX * 2) / Math.max(1, series.length);
  const barW = Math.min(34, step * 0.45);

  const bars = series
    .map((item, idx) => {
      const cx = padX + step * idx + step / 2;
      const val = item.hours > 0 ? item.hours : item.tasks * 0.5;
      const barH = Math.max(val > 0 ? 6 : 2, (val / maxVal) * usableH);
      const y = chartBottom - barH;
      const displayText = item.hours > 0 ? `${item.hours}h` : item.tasks > 0 ? `${item.tasks}t` : "0";
      return `
        <g>
          <rect x="${cx - barW / 2}" y="${y}" width="${barW}" height="${barH}" rx="7" fill="${
        val > 0 ? accentColor : "#D9C3A0"
      }"></rect>
          <text x="${cx}" y="${y - 6}" text-anchor="middle" class="chart-value-label">${displayText}</text>
          <text x="${cx}" y="${height - 8}" text-anchor="middle" class="chart-label">${esc(item.label)}</text>
        </g>
      `;
    })
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Study progress chart">
      <line x1="${padX}" y1="${chartBottom}" x2="${width - padX}" y2="${chartBottom}" stroke="#D9C3A0" stroke-width="1"></line>
      ${bars}
    </svg>
  `;
}

function renderProgressRing(title, pct, colorVar) {
  const r = 38;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = c - (clamped / 100) * c;

  return `
    <div class="plum-ring-card">
      <div class="plum-ring-title">${esc(title)}</div>
      <div class="ring-wrap">
        <svg class="ring-svg" viewBox="0 0 92 92">
          <circle class="ring-track" cx="46" cy="46" r="${r}"></circle>
          <circle
            class="ring-progress"
            cx="46"
            cy="46"
            r="${r}"
            stroke="${colorVar}"
            stroke-dasharray="${c.toFixed(2)}"
            stroke-dashoffset="${offset.toFixed(2)}"
          ></circle>
        </svg>
        <div class="ring-value">${clamped}%</div>
      </div>
    </div>
  `;
}

// ==========================================================================
// Mini Calendar Renderer
// ==========================================================================
function renderMiniCalendar() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const monthName = calendarCursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayISO = getTodayISO();
  const activityByDate = getActivityByDateMap();

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    .map((w) => `<div class="cal-weekday">${w}</div>`)
    .join("");

  let cells = "";
  for (let i = 0; i < startOffset; i++) {
    cells += `<div class="cal-day muted"></div>`;
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const isToday = iso === todayISO;
    const activity = activityByDate[iso] || { tasks: 0, hours: 0 };
    const activityLevel = Math.min(4, activity.tasks);
    cells += `<button type="button" class="cal-day ${isToday ? "today" : ""} ${
      activityLevel ? `activity-${activityLevel}` : ""
    }" data-cal-date="${iso}" aria-label="${iso}: ${activity.tasks} completed tasks, ${activity.hours.toFixed(1)} study hours" title="${iso}: ${activity.tasks} completed tasks · ${activity.hours.toFixed(1)} study hours">${d}</button>`;
  }

  return `
    <div class="mini-calendar">
      <div class="cal-header">
        <button type="button" class="cal-nav-btn" id="calPrevBtn" aria-label="Previous month">&lsaquo;</button>
        <span class="cal-month-label">${esc(monthName)}</span>
        <button type="button" class="cal-nav-btn" id="calNextBtn" aria-label="Next month">&rsaquo;</button>
      </div>
      <div class="cal-grid">
        ${weekdays}
        ${cells}
      </div>
      <div class="activity-legend" aria-label="Activity intensity, based on completed tasks">
        <span>Less</span><i class="activity-legend-cell level-0"></i><i class="activity-legend-cell level-1"></i><i class="activity-legend-cell level-2"></i><i class="activity-legend-cell level-3"></i><i class="activity-legend-cell level-4"></i><span>More</span>
      </div>
    </div>
  `;
}

function getDashboardFocus() {
  const scheduledTask = state.dailyTasks.find((task) => task.date === getTodayISO() && !task.completed);
  if (scheduledTask) {
    return {
      kind: "daily",
      id: scheduledTask.id,
      title: scheduledTask.name,
      detail: `${scheduledTask.startTime || "--:--"} - ${scheduledTask.endTime || "--:--"} · ${Number(scheduledTask.plannedHours) || 0}h planned`
    };
  }

  for (const day of state.pythonDays) {
    const exercise = (day.exercises || []).find((item) => !item.done);
    if (exercise) {
      return {
        kind: "python",
        day: day.day,
        exerciseType: exercise.type,
        title: `Day ${day.day}: ${day.topic}`,
        detail: `${exercise.type} task · ${exercise.question}`
      };
    }
  }

  return null;
}

// ==========================================================================
// 1. Dashboard
// ==========================================================================
function renderDashboard() {
  const container = document.getElementById("view-dashboard");
  const m = getMetrics();
  const focus = getDashboardFocus();
  const certificatesReceived = state.certificates.filter((certificate) => certificate.received).length;
  const projectsCompleted = state.projects.filter((project) => project.status === "Completed").length;
  const topics = [
    { name: "Python 28 Days", pct: m.pythonPct },
    ...state.roadmap.map((item) => ({ name: `${item.month}: ${item.title}`, pct: Number(item.progress) || 0 }))
  ];
  const series = buildGraphSeries(dashboardGraphMode);

  container.innerHTML = `
    <div class="dashboard-layout">
      <div class="dashboard-left">
        <div class="dashboard-top-row">
          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Today's Task</h2>
                <div class="card-subtitle">${m.todayCompletedTasks} completed today</div>
              </div>
            </div>
            ${focus ? `
              <div class="dashboard-focus">
                <h3>${esc(focus.title)}</h3>
                <p>${esc(focus.detail)}</p>
                <button
                  type="button"
                  class="btn btn-primary"
                  data-start-task="${focus.kind}"
                  ${focus.kind === "daily" ? `data-task-id="${esc(focus.id)}"` : `data-day="${focus.day}" data-exercise-type="${esc(focus.exerciseType)}"`}
                >Start</button>
              </div>
            ` : `<div class="empty-state">All current Python tasks are complete. Add a daily task or review your roadmap.</div>`}
          </div>

          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Your Learning Snapshot</h2>
            </div>
            <div class="dashboard-stats">
              <div class="metric-pill"><div class="metric-value">${m.streak}</div><div class="metric-label">Day streak</div></div>
              <div class="metric-pill"><div class="metric-value">${m.codingTasksSolved} / ${m.codingTasksTotal}</div><div class="metric-label">Coding tasks solved</div></div>
              <div class="metric-pill"><div class="metric-value">${m.totalStudyHours}h</div><div class="metric-label">Study hours</div></div>
              <div class="metric-pill"><div class="metric-value">${projectsCompleted} / ${state.projects.length}</div><div class="metric-label">Projects completed</div></div>
              <div class="metric-pill"><div class="metric-value">${certificatesReceived} / ${state.certificates.length}</div><div class="metric-label">Certificates received</div></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Activity Calendar</h2>
              <div class="card-subtitle">Green levels reflect completed tasks on each date</div>
            </div>
          </div>
          <div class="activity-calendar-wrap">
            ${renderMiniCalendar()}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Topic Progress</h2>
              <div class="card-subtitle">${m.pyCompletedDays} of 28 Python days completed</div>
            </div>
          </div>
          <div class="data-list">
            ${topics.map((topic) => {
              const pct = Math.max(0, Math.min(100, Number(topic.pct) || 0));
              return `
                <div class="subject-row">
                  <div class="subject-row-head"><span>${esc(topic.name)}</span><strong>${pct}%</strong></div>
                  <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Study Progress Graphs</h2>
              <div class="card-subtitle">Overall: ${m.overallProgress}% &middot; Completed today: ${m.todayCompletedTasks} &middot; Total: ${m.totalStudyHours}h &middot; Streak: ${m.streak}d</div>
            </div>
            <div class="tab-group" role="tablist">
              <button type="button" class="tab-btn ${dashboardGraphMode === "daily" ? "active" : ""}" data-graph-mode="daily">Daily</button>
              <button type="button" class="tab-btn ${dashboardGraphMode === "weekly" ? "active" : ""}" data-graph-mode="weekly">Weekly</button>
              <button type="button" class="tab-btn ${dashboardGraphMode === "monthly" ? "active" : ""}" data-graph-mode="monthly">Monthly</button>
            </div>
          </div>
          <div class="chart-box">
            ${renderBarChartSVG(series, "#C9A45C")}
          </div>
        </div>
      </div>

      <aside class="dashboard-rail" aria-label="Progress highlights">
        ${renderProgressRing("Overall Progress", m.overallProgress, "var(--ring-coral)")}
        ${renderProgressRing("Python 28 Days", m.pythonPct, "var(--ring-teal)")}
        ${renderProgressRing("Today's Goal", m.todayGoalPct, "var(--ring-gold)")}
        <div class="rail-footer">
          <button type="button" class="rail-link" data-goto="analytics">Open Analytics &rarr;</button>
        </div>
      </aside>
    </div>
  `;
}

// ==========================================================================
// 2. Python 28 Days
// ==========================================================================
function renderPython28Days() {
  const container = document.getElementById("view-python");
  const m = getMetrics();
  const q = searchQuery.trim().toLowerCase();

  const filteredDays = state.pythonDays.filter((d) => {
    const prog = getPythonDayProgress(d);
    if (q && !d.topic.toLowerCase().includes(q) && !`day ${d.day}`.includes(q)) return false;
    if (pythonFilter === "pending") return prog.status !== "Completed";
    if (pythonFilter === "completed") return prog.status === "Completed";
    if (pythonFilter === "projects") return d.isMiniProject;
    return true;
  });

  container.innerHTML = `
    <div class="section-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Python 28 Days Roadmap</h2>
            <div class="card-subtitle">Basic, medium, interview coding &amp; theory practice, plus your daily study schedule</div>
          </div>
          <span class="status-chip ${m.pythonPct === 100 ? "completed" : ""}">${m.pythonPct}% Overall</span>
        </div>

        <div class="summary-banner">
          <div class="metric-pill">
            <div class="metric-value">${m.pyCompletedDays} / 28</div>
            <div class="metric-label">Days Completed</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${m.pyChecklistDone} / ${m.pyChecklistTotal}</div>
            <div class="metric-label">Coding &amp; Theory Tasks</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${m.pyHours} hrs</div>
            <div class="metric-label">Actual Study Hours</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${m.streak} day${m.streak === 1 ? "" : "s"}</div>
            <div class="metric-label">Current Streak</div>
          </div>
        </div>

        <div style="margin-top: 12px;">
          <div class="progress-track">
            <div class="progress-fill teal" style="width: ${m.pythonPct}%"></div>
          </div>
        </div>
      </div>

      <div class="filter-bar">
        <div class="tab-group">
          <button type="button" class="tab-btn ${pythonFilter === "all" ? "active" : ""}" data-py-filter="all">All (28)</button>
          <button type="button" class="tab-btn ${pythonFilter === "pending" ? "active" : ""}" data-py-filter="pending">Pending</button>
          <button type="button" class="tab-btn ${pythonFilter === "completed" ? "active" : ""}" data-py-filter="completed">Completed</button>
          <button type="button" class="tab-btn ${pythonFilter === "projects" ? "active" : ""}" data-py-filter="projects">Mini Projects</button>
        </div>
      </div>

      <div class="python-days-grid">
        ${
          filteredDays.length
            ? filteredDays.map((d) => {
              const prog = getPythonDayProgress(d);
              const badgeCls = prog.status === "Completed" ? "completed" : prog.status === "In Progress" ? "in-progress" : "";
              return `
                <article class="day-card ${d.isMiniProject ? "is-mini-project" : ""}">
                  <div class="day-card-top">
                    <div>
                      <div class="day-num">Day ${d.day} ${d.isMiniProject ? '<span class="status-chip mini-project">Project</span>' : ""}</div>
                      <h3 class="day-topic">${esc(d.topic)}</h3>
                    </div>
                    <span class="status-chip ${badgeCls}">${prog.status}</span>
                  </div>

                  <div class="python-exercises">
                    ${d.exercises.map((exercise) => `
                      <article class="exercise-card ${exercise.done ? "completed" : ""}" id="python-task-${d.day}-${esc(exercise.type)}">
                        <div class="exercise-heading">
                          <h4>${esc(exercise.type)} task</h4>
                          <button
                            type="button"
                            class="btn btn-sm ${exercise.done ? "exercise-done" : ""}"
                            data-exercise-toggle="${d.day}"
                            data-exercise-type="${esc(exercise.type)}"
                            aria-label="${exercise.done ? "Mark incomplete" : "Mark done"}: ${esc(exercise.type)} task"
                          >${exercise.done ? "Done ✓" : "Done"}</button>
                        </div>
                        <p class="exercise-question">${esc(exercise.question)}</p>
                        <p class="exercise-hint"><strong>Hint:</strong> ${esc(exercise.hint)}</p>
                        <label class="field exercise-link-field">
                          <span>GitHub link</span>
                          <input
                            class="input"
                            type="url"
                            placeholder="https://github.com/..."
                            value="${esc(exercise.githubLink || "")}"
                            data-exercise-link="${d.day}"
                            data-exercise-type="${esc(exercise.type)}"
                          />
                        </label>
                      </article>
                    `).join("")}
                  </div>

                  <details class="legacy-checklist">
                    <summary>Earlier learning checklist</summary>
                    <div class="checklist">
                      <label class="check-row ${d.checklist.learn ? "checked" : ""}">
                        <input type="checkbox" data-py-check="${d.day}" data-key="learn" ${d.checklist.learn ? "checked" : ""} />
                        <span>Learn topic</span>
                      </label>
                      <label class="check-row ${d.checklist.problems ? "checked" : ""}">
                        <input type="checkbox" data-py-check="${d.day}" data-key="problems" ${d.checklist.problems ? "checked" : ""} />
                        <span>5 coding problems</span>
                      </label>
                      <label class="check-row ${d.checklist.revision ? "checked" : ""}">
                        <input type="checkbox" data-py-check="${d.day}" data-key="revision" ${d.checklist.revision ? "checked" : ""} />
                        <span>Revision</span>
                      </label>
                    </div>
                  </details>

                  <div class="day-progress-row">
                    <div class="progress-track">
                      <div class="progress-fill" style="width: ${prog.pct}%"></div>
                    </div>
                    <span class="day-pct">${prog.pct}%</span>
                  </div>

                  <div class="day-card-footer">
                    <label class="hours-inline">
                      Actual hrs:
                      <input type="number" min="0" max="24" step="0.5" value="${d.actualHours}" data-py-hours="${d.day}" />
                    </label>
                    <span class="card-subtitle">${prog.doneCount}/${prog.total} done</span>
                  </div>
                </article>
              `;
            }).join("")
            : `<div class="empty-state">No matching Python days found.</div>`
        }
      </div>

      <div id="embeddedDailyTracker"></div>
    </div>
  `;
  renderDailyTracker();
}

// ==========================================================================
// 3. Daily Study Tracker
// ==========================================================================
function renderDailyTracker() {
  const container = document.getElementById("embeddedDailyTracker") || document.getElementById("view-daily");
  if (!container) return;
  const q = searchQuery.trim().toLowerCase();

  const dayTasks = state.dailyTasks.filter(
    (t) => t.date === selectedDailyDate && (!q || t.name.toLowerCase().includes(q))
  );

  const plannedTotal = dayTasks.reduce((s, t) => s + (Number(t.plannedHours) || 0), 0);
  const actualTotal = dayTasks.reduce((s, t) => s + (Number(t.actualHours) || 0), 0);
  const completedCount = dayTasks.filter((t) => t.completed).length;
  const pct = dayTasks.length ? Math.round((completedCount / dayTasks.length) * 100) : 0;

  // Build daily task chart series (shows each task's actual hours for the selected date, or 7-day trend)
  const taskChartSeries = dayTasks.length
    ? dayTasks.slice(0, 7).map((t) => ({
        label: t.name.length > 9 ? t.name.slice(0, 8) + "…" : t.name,
        hours: Number(t.actualHours) || 0,
        tasks: t.completed ? 1 : 0
      }))
    : buildGraphSeries("daily");

  container.innerHTML = `
    <div class="section-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Daily Study Tracker</h2>
            <div class="card-subtitle">Schedule tasks, track planned vs actual hours</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <input type="date" class="input" id="dailyDatePicker" value="${esc(selectedDailyDate)}" style="width:auto;" />
            ${
              state.settings.timetableTemplates.length
                ? `<button type="button" class="btn btn-sm" id="applyTemplateBtn">Load Saved Timetable</button>`
                : ""
            }
          </div>
        </div>

        <div class="summary-banner">
          <div class="metric-pill">
            <div class="metric-value">${completedCount} / ${dayTasks.length}</div>
            <div class="metric-label">Tasks Completed</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${plannedTotal.toFixed(1)}h</div>
            <div class="metric-label">Planned Hours</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${actualTotal.toFixed(1)}h</div>
            <div class="metric-label">Actual Hours</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${pct}%</div>
            <div class="metric-label">Day Completion</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Add Daily Task</h3>
        </div>
        <form id="addDailyTaskForm" class="form-grid">
          <div class="field">
            <label for="dtName">Task Name</label>
            <input class="input" id="dtName" type="text" placeholder="e.g., Python Loops Practice" required />
          </div>
          <div class="field">
            <label for="dtStart">Start Time</label>
            <input class="input" id="dtStart" type="time" value="09:00" required />
          </div>
          <div class="field">
            <label for="dtEnd">End Time</label>
            <input class="input" id="dtEnd" type="time" value="10:30" required />
          </div>
          <div class="field">
            <label for="dtPlanned">Planned Hours</label>
            <input class="input" id="dtPlanned" type="number" min="0" max="24" step="0.25" value="1.5" required />
          </div>
          <div class="field">
            <label for="dtActual">Actual Hours</label>
            <input class="input" id="dtActual" type="number" min="0" max="24" step="0.25" value="0" />
          </div>
          <div class="field">
            <button type="submit" class="btn btn-primary">+ Add Task</button>
          </div>
        </form>
      </div>

      <div class="analytics-grid">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Tasks for ${esc(selectedDailyDate)}</h3>
            <span class="status-chip ${pct === 100 && dayTasks.length ? "completed" : ""}">${pct}%</span>
          </div>
          <div class="data-list">
            ${
              dayTasks.length
                ? dayTasks.map((t) => `
                  <div class="item-card" data-daily-focus="${esc(t.id)}">
                    <label class="check-row ${t.completed ? "checked" : ""}" style="flex:1; min-width:180px;">
                      <input type="checkbox" data-toggle-daily-cb="${t.id}" ${t.completed ? "checked" : ""} />
                      <div>
                        <div class="item-title">${esc(t.name)}</div>
                        <div class="item-meta">${esc(t.startTime)} - ${esc(t.endTime)} &middot; Planned: ${t.plannedHours}h</div>
                      </div>
                    </label>
                    <div class="item-actions">
                      <label class="hours-inline">
                        Actual:
                        <input type="number" min="0" max="24" step="0.25" value="${t.actualHours}" data-daily-actual="${t.id}" />
                      </label>
                      <button type="button" class="btn btn-sm btn-danger" data-delete-daily="${t.id}">Delete</button>
                    </div>
                  </div>
                `).join("")
                : `<div class="empty-state">No tasks added for ${esc(selectedDailyDate)} yet.</div>`
            }
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Daily Progress Graph</h3>
              <div class="card-subtitle">${dayTasks.length ? "Hours logged per task on " + selectedDailyDate : "Last 7 days study hours"}</div>
            </div>
          </div>
          <div class="chart-box">
            ${renderBarChartSVG(taskChartSeries, "#C9A45C")}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================================================
// 4. Holiday Tracker
// ==========================================================================
function renderHolidayTracker() {
  const container = document.getElementById("view-holidays");
  const q = searchQuery.trim().toLowerCase();

  const counts = {
    college: state.holidays.filter((h) => h.category === "28 days college leave").length,
    sundays: state.holidays.filter((h) => h.category === "Sundays").length,
    public: state.holidays.filter((h) => h.category === "Public holidays").length,
    personal: state.holidays.filter((h) => h.category === "Personal holidays").length,
    studied: state.holidays.filter((h) => h.studyStatus === "studied").length,
    rest: state.holidays.filter((h) => h.studyStatus !== "studied").length
  };

  const filtered = state.holidays
    .filter((h) => {
      if (q && !h.title.toLowerCase().includes(q) && !h.category.toLowerCase().includes(q)) return false;
      if (holidayFilter === "studied") return h.studyStatus === "studied";
      if (holidayFilter === "rest") return h.studyStatus !== "studied";
      if (holidayFilter !== "all") return h.category === holidayFilter;
      return true;
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  container.innerHTML = `
    <div class="section-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Holiday Tracker</h2>
            <div class="card-subtitle">Track college leave, Sundays, public &amp; personal holidays, study vs rest days</div>
          </div>
        </div>
        <div class="summary-banner">
          <div class="metric-pill">
            <div class="metric-value">${counts.college} / 28</div>
            <div class="metric-label">College Leave Days</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${counts.sundays}</div>
            <div class="metric-label">Sundays</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${counts.public + counts.personal}</div>
            <div class="metric-label">Public &amp; Personal</div>
          </div>
          <div class="metric-pill">
            <div class="metric-value">${counts.studied} / ${counts.rest}</div>
            <div class="metric-label">Studied / Rest Days</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Add Holiday / Leave Entry</h3>
        </div>
        <form id="addHolidayForm" class="form-grid">
          <div class="field">
            <label for="holDate">Date</label>
            <input class="input" id="holDate" type="date" value="${getTodayISO()}" required />
          </div>
          <div class="field">
            <label for="holTitle">Title / Reason</label>
            <input class="input" id="holTitle" type="text" placeholder="e.g., Semester Break Day 1" required />
          </div>
          <div class="field">
            <label for="holCategory">Category</label>
            <select class="select" id="holCategory">
              <option value="28 days college leave">28 days college leave</option>
              <option value="Sundays">Sundays</option>
              <option value="Public holidays">Public holidays</option>
              <option value="Personal holidays">Personal holidays</option>
            </select>
          </div>
          <div class="field">
            <label for="holStatus">Holiday Study Status</label>
            <select class="select" id="holStatus">
              <option value="rest">Rest Day</option>
              <option value="studied">Studied on Holiday</option>
            </select>
          </div>
          <div class="field">
            <label for="holHours">Study Hours (if studied)</label>
            <input class="input" id="holHours" type="number" min="0" max="24" step="0.5" value="0" />
          </div>
          <div class="field">
            <button type="submit" class="btn btn-primary">+ Add Holiday</button>
          </div>
        </form>
      </div>

      <div class="filter-bar">
        <div class="tab-group" style="flex-wrap:wrap;">
          <button type="button" class="tab-btn ${holidayFilter === "all" ? "active" : ""}" data-hol-filter="all">All (${state.holidays.length})</button>
          <button type="button" class="tab-btn ${holidayFilter === "28 days college leave" ? "active" : ""}" data-hol-filter="28 days college leave">College Leave</button>
          <button type="button" class="tab-btn ${holidayFilter === "Sundays" ? "active" : ""}" data-hol-filter="Sundays">Sundays</button>
          <button type="button" class="tab-btn ${holidayFilter === "Public holidays" ? "active" : ""}" data-hol-filter="Public holidays">Public</button>
          <button type="button" class="tab-btn ${holidayFilter === "Personal holidays" ? "active" : ""}" data-hol-filter="Personal holidays">Personal</button>
          <button type="button" class="tab-btn ${holidayFilter === "studied" ? "active" : ""}" data-hol-filter="studied">Studied</button>
          <button type="button" class="tab-btn ${holidayFilter === "rest" ? "active" : ""}" data-hol-filter="rest">Rest Days</button>
        </div>
      </div>

      <div class="card">
        <div class="data-list">
          ${
            filtered.length
              ? filtered.map((h) => `
                <div class="item-card">
                  <div class="item-main">
                    <div class="item-title">${esc(h.title)} <span class="status-chip">${esc(h.category)}</span></div>
                    <div class="item-meta">${esc(h.date)} &middot; ${h.studyStatus === "studied" ? `Studied (${h.studyHours || 0}h)` : "Rest Day"}</div>
                  </div>
                  <div class="item-actions">
                    <button type="button" class="btn btn-sm" data-toggle-hol-status="${h.id}">
                      ${h.studyStatus === "studied" ? "Mark Rest Day" : "Mark Studied"}
                    </button>
                    ${
                      h.studyStatus === "studied"
                        ? `<label class="hours-inline">Hrs: <input type="number" min="0" max="24" step="0.5" value="${h.studyHours || 0}" data-hol-hours="${h.id}" /></label>`
                        : ""
                    }
                    <button type="button" class="btn btn-sm btn-danger" data-delete-hol="${h.id}">Delete</button>
                  </div>
                </div>
              `).join("")
              : `<div class="empty-state">No holidays logged yet. Add real dates above or configure your 28-day college leave range in Settings.</div>`
          }
        </div>
      </div>
    </div>
  `;
}

// ==========================================================================
// 5. Free Certificates (Strictly ₹0 Course Fee & ₹0 Certificate Fee)
// ==========================================================================
function renderFreeCertificates() {
  const container = document.getElementById("view-certificates");
  const q = searchQuery.trim().toLowerCase();

  const filtered = state.certificates.filter(
    (c) => !q || c.courseName.toLowerCase().includes(q) || c.platform.toLowerCase().includes(q)
  );
  const receivedCount = state.certificates.filter((c) => c.received).length;

  container.innerHTML = `
    <div class="section-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Free Certificates</h2>
            <div class="card-subtitle">Only 100% free courses allowed (Course Fee = ₹0 and Certificate Fee = ₹0)</div>
          </div>
          <span class="status-chip completed">${receivedCount} / ${state.certificates.length} Received</span>
        </div>

        <form id="addCertForm" class="form-grid">
          <div class="field">
            <label for="certCourse">Course Name</label>
            <input class="input" id="certCourse" type="text" placeholder="e.g., CS50P Python" required />
          </div>
          <div class="field">
            <label for="certPlatform">Platform</label>
            <input class="input" id="certPlatform" type="text" placeholder="e.g., freeCodeCamp / edX" required />
          </div>
          <div class="field">
            <label for="certDuration">Duration</label>
            <input class="input" id="certDuration" type="text" placeholder="e.g., 10 weeks" required />
          </div>
          <div class="field">
            <label for="certCourseFee">Course Fee (₹)</label>
            <input class="input" id="certCourseFee" type="number" min="0" step="1" value="0" required />
          </div>
          <div class="field">
            <label for="certFee">Certificate Fee (₹)</label>
            <input class="input" id="certFee" type="number" min="0" step="1" value="0" required />
          </div>
          <div class="field">
            <label for="certStart">Start Date</label>
            <input class="input" id="certStart" type="date" required />
          </div>
          <div class="field">
            <label for="certEnd">Completion Date</label>
            <input class="input" id="certEnd" type="date" />
          </div>
          <div class="field">
            <label for="certReceived">Certificate Status</label>
            <select class="select" id="certReceived">
              <option value="no">Pending</option>
              <option value="yes">Received</option>
            </select>
          </div>
          <div class="field">
            <label for="certLink">Certificate Link</label>
            <input class="input" id="certLink" type="url" placeholder="https://..." />
          </div>
          <div class="field">
            <button type="submit" class="btn btn-primary">+ Add Free Certificate</button>
          </div>
        </form>
        ${uiFeedback.certError ? `<div class="error-msg" id="certErrorMsg">${esc(uiFeedback.certError)}</div>` : ""}
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">My Free Certificates (${filtered.length})</h3>
        </div>
        <div class="data-list">
          ${
            filtered.length
              ? filtered.map((c) => `
                <div class="item-card">
                  <div class="item-main">
                    <div class="item-title">
                      ${esc(c.courseName)}
                      <span class="status-chip ${c.received ? "completed" : "in-progress"}">${c.received ? "Received" : "Pending"}</span>
                    </div>
                    <div class="item-meta">
                      ${esc(c.platform)} &middot; ${esc(c.duration)} &middot; Course Fee: ₹${c.courseFee} &middot; Cert Fee: ₹${c.certificateFee}
                      &middot; Start: ${esc(c.startDate || "-")} &middot; Completed: ${esc(c.completionDate || "-")}
                    </div>
                  </div>
                  <div class="item-actions">
                    ${c.link ? `<a href="${esc(c.link)}" target="_blank" rel="noopener noreferrer" class="link-pill">View Certificate</a>` : ""}
                    <button type="button" class="btn btn-sm" data-toggle-cert="${c.id}">
                      ${c.received ? "Mark Pending" : "Mark Received"}
                    </button>
                    <button type="button" class="btn btn-sm btn-danger" data-delete-cert="${c.id}">Delete</button>
                  </div>
                </div>
              `).join("")
              : `<div class="empty-state">No certificates added yet. Only courses with ₹0 course fee and ₹0 certificate fee are accepted.</div>`
          }
        </div>
      </div>
    </div>
  `;
}

// ==========================================================================
// 6. 6 Months Roadmap
// ==========================================================================
function renderSixMonthsRoadmap() {
  const container = document.getElementById("view-roadmap");
  const q = searchQuery.trim().toLowerCase();

  const months = state.roadmap
    .filter(
      (m) => !q || m.month.toLowerCase().includes(q) || m.title.toLowerCase().includes(q) || (m.notes || "").toLowerCase().includes(q)
    )
    .sort((a, b) => Number(a.id) - Number(b.id));
  const avg = state.roadmap.length
    ? Math.round(state.roadmap.reduce((s, m) => s + (Number(m.progress) || 0), 0) / state.roadmap.length)
    : 0;

  container.innerHTML = `
    <div class="section-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">6 Months Learning Roadmap</h2>
            <div class="card-subtitle">Topics by month · Set progress to 100% to mark a month Done; all other progress remains Pending</div>
          </div>
          <span class="status-chip ${avg === 100 ? "completed" : ""}">${avg}% Average</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${avg}%"></div>
        </div>
      </div>

      <div class="roadmap-grid">
        ${
          months.map((m) => {
            const pct = Math.max(0, Math.min(100, Number(m.progress) || 0));
            const status = pct === 100 ? "Done" : "Pending";
            const cls = pct === 100 ? "completed" : "";
            return `
              <article class="day-card">
                <div class="day-card-top">
                  <div>
                    <div class="day-num">${esc(m.month)}</div>
                    <h3 class="day-topic">${esc(m.title)}</h3>
                  </div>
                  <span class="status-chip ${cls}">${status}</span>
                </div>

                <div class="field">
                  <label>Progress: ${pct}%</label>
                  <input type="range" min="0" max="100" step="5" value="${pct}" class="range-input" data-roadmap-progress="${m.id}" />
                  <div class="progress-track">
                    <div class="progress-fill teal" style="width: ${pct}%"></div>
                  </div>
                </div>

                <div class="field">
                  <label>Notes / Milestones</label>
                  <textarea rows="2" class="textarea" data-roadmap-notes="${m.id}" placeholder="Key subtopics or milestones...">${esc(m.notes || "")}</textarea>
                </div>
              </article>
            `;
          }).join("")
        }
      </div>
    </div>
  `;
}

// ==========================================================================
// 7. Project Tracker
// ==========================================================================
function renderProjectTracker() {
  const container = document.getElementById("view-projects");
  const q = searchQuery.trim().toLowerCase();

  const filtered = state.projects.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.technology.toLowerCase().includes(q)
  );
  const filteredMiniProjects = state.projectSchedule.filter(
    (project) => !q || `week ${project.week}`.includes(q) || (project.name || "").toLowerCase().includes(q)
  );
  const miniProjectsCompleted = state.projectSchedule.filter((project) => project.status === "Completed").length;
  const completedCount = state.projects.filter((p) => p.status === "Completed").length;

  container.innerHTML = `
    <div class="section-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Mini Projects Every 2 Weeks</h2>
            <div class="card-subtitle">A six-month plan with project slots at Weeks 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, and 24</div>
          </div>
          <span class="status-chip ${miniProjectsCompleted === state.projectSchedule.length && state.projectSchedule.length ? "completed" : ""}">${miniProjectsCompleted} / ${state.projectSchedule.length} slots complete</span>
        </div>
        <div class="roadmap-grid">
          ${
            filteredMiniProjects.length
              ? filteredMiniProjects.map((project) => {
                const statusClass = project.status === "Completed" ? "completed" : project.status === "In Progress" ? "in-progress" : "";
                return `
                  <article class="day-card">
                    <div class="day-card-top">
                      <div>
                        <div class="day-num">Week ${project.week}</div>
                        <h3 class="day-topic">${esc(project.name || "Mini project")}</h3>
                      </div>
                      <span class="status-chip ${statusClass}">${esc(project.status)}</span>
                    </div>
                    <div class="field">
                      <label>Project name</label>
                      <input class="input" type="text" value="${esc(project.name || "")}" placeholder="Add your project name" data-mini-project-field="name" data-mini-project-id="${esc(project.id)}" />
                    </div>
                    <div class="field">
                      <label>Status</label>
                      <select class="select" data-mini-project-status="${esc(project.id)}" ${project.name ? "" : "disabled"}>
                        <option value="Planned" ${project.status === "Planned" ? "selected" : ""}>Planned</option>
                        <option value="In Progress" ${project.status === "In Progress" ? "selected" : ""}>In Progress</option>
                        <option value="Completed" ${project.status === "Completed" ? "selected" : ""}>Completed</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>GitHub link</label>
                      <input class="input" type="url" value="${esc(project.githubLink || "")}" placeholder="https://github.com/..." data-mini-project-field="githubLink" data-mini-project-id="${esc(project.id)}" />
                    </div>
                    <div class="field">
                      <label>Demo link</label>
                      <input class="input" type="url" value="${esc(project.demoLink || "")}" placeholder="https://..." data-mini-project-field="demoLink" data-mini-project-id="${esc(project.id)}" />
                    </div>
                  </article>
                `;
              }).join("")
              : `<div class="empty-state">No mini project weeks match your search.</div>`
          }
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Add Another Project</h2>
            <div class="card-subtitle">Keep tracking projects outside the biweekly mini project plan</div>
          </div>
          <span class="status-chip completed">${completedCount} / ${state.projects.length} Completed</span>
        </div>

        <form id="addProjectForm" class="form-grid">
          <div class="field">
            <label for="projName">Project Name</label>
            <input class="input" id="projName" type="text" placeholder="e.g., Personal Portfolio" required />
          </div>
          <div class="field">
            <label for="projTech">Technology</label>
            <input class="input" id="projTech" type="text" placeholder="e.g., Python, Django, HTML/CSS" required />
          </div>
          <div class="field">
            <label for="projStart">Start Date</label>
            <input class="input" id="projStart" type="date" value="${getTodayISO()}" required />
          </div>
          <div class="field">
            <label for="projDeadline">Deadline</label>
            <input class="input" id="projDeadline" type="date" required />
          </div>
          <div class="field">
            <label for="projStatus">Status</label>
            <select class="select" id="projStatus">
              <option value="Planned">Planned</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div class="field">
            <label for="projGithub">GitHub Link</label>
            <input class="input" id="projGithub" type="url" placeholder="https://github.com/..." />
          </div>
          <div class="field">
            <label for="projLive">Demo Link</label>
            <input class="input" id="projLive" type="url" placeholder="https://..." />
          </div>
          <div class="field">
            <button type="submit" class="btn btn-primary">+ Add Project</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Other Projects (${filtered.length})</h3>
        </div>
        <div class="data-list">
          ${
            filtered.length
              ? filtered.map((p) => {
                const cls = p.status === "Completed" ? "completed" : p.status === "In Progress" ? "in-progress" : "";
                return `
                  <div class="item-card">
                    <div class="item-main">
                      <div class="item-title">
                        ${esc(p.name)}
                        <span class="status-chip ${cls}">${esc(p.status)}</span>
                      </div>
                      <div class="item-meta">
                        Tech: ${esc(p.technology)} &middot; Start: ${esc(p.startDate || "-")} &middot; Deadline: ${esc(p.deadline || "-")}
                      </div>
                    </div>
                    <div class="item-actions">
                      ${p.githubLink ? `<a href="${esc(p.githubLink)}" target="_blank" rel="noopener noreferrer" class="link-pill">GitHub</a>` : ""}
                      ${p.liveLink ? `<a href="${esc(p.liveLink)}" target="_blank" rel="noopener noreferrer" class="link-pill">Demo</a>` : ""}
                      <select class="select" style="width:auto;" data-project-status="${p.id}">
                        <option value="Planned" ${p.status === "Planned" ? "selected" : ""}>Planned</option>
                        <option value="In Progress" ${p.status === "In Progress" ? "selected" : ""}>In Progress</option>
                        <option value="Completed" ${p.status === "Completed" ? "selected" : ""}>Completed</option>
                      </select>
                      <button type="button" class="btn btn-sm btn-danger" data-delete-project="${p.id}">Delete</button>
                    </div>
                  </div>
                `;
              }).join("")
              : `<div class="empty-state">No projects added yet. Add your first project above!</div>`
          }
        </div>
      </div>
    </div>
  `;
}

function getCompletedLearningItems() {
  const items = [];
  const checklistLabels = {
    learn: "Learn topic",
    problems: "Coding problems",
    revision: "Revision"
  };

  state.pythonDays.forEach((day) => {
    Object.entries(day.completedDates || {}).forEach(([key, date]) => {
      if (date && checklistLabels[key]) {
        items.push({
          date,
          title: `Day ${day.day} · ${day.topic} — ${checklistLabels[key]}`
        });
      }
    });
    (day.exercises || []).forEach((exercise) => {
      if (exercise.done) {
        items.push({
          date: exercise.completedDate || "",
          title: `Day ${day.day} · ${day.topic} — ${exercise.type}: ${exercise.question}`
        });
      }
    });
  });

  state.dailyTasks.forEach((task) => {
    if (task.completed) items.push({ date: task.date || "", title: task.name });
  });
  state.projectSchedule.forEach((project) => {
    if (project.status === "Completed" && project.name) {
      items.push({ date: "", title: `Mini project: ${project.name} (Week ${project.week})` });
    }
  });
  state.projects.forEach((project) => {
    if (project.status === "Completed" && project.name) {
      items.push({ date: "", title: `Project: ${project.name}` });
    }
  });

  return items.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

function buildLinkedInDraft(day, completedItems) {
  const heading = day === "wednesday" ? "Wednesday learning update" : "Sunday learning reflection";
  const items = completedItems.slice(0, 5).map((item) => `- ${item.title}`).join("\n");
  return `${heading}\n\nRecently completed:\n${items}\n\nOne takeaway: [Add a short reflection]\n\n#LearningInPublic`;
}

async function copyLinkedInDraft(textarea) {
  let clipboardError = null;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(textarea.value);
      return;
    } catch (error) {
      clipboardError = error;
    }
  }

  if (typeof document.execCommand === "function") {
    textarea.focus();
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    if (copied) return;
  }

  throw new Error(clipboardError?.message || "Clipboard access is unavailable in this browser context.");
}

function renderLinkedInDrafts() {
  const container = document.getElementById("view-linkedin");
  const completedItems = getCompletedLearningItems();
  const days = [
    { key: "wednesday", label: "Wednesday" },
    { key: "sunday", label: "Sunday" }
  ];

  container.innerHTML = `
    <div class="section-stack">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">LinkedIn Post Drafts</h2>
            <div class="card-subtitle">Create editable Wednesday and Sunday drafts from completed tracker items.</div>
          </div>
          <button type="button" class="btn btn-primary" id="generateLinkedInDrafts" ${completedItems.length ? "" : "disabled"}>
            Generate drafts
          </button>
        </div>
        <p class="linkedin-note">
          ${completedItems.length} completed item${completedItems.length === 1 ? "" : "s"} available. Drafts use up to five recent completions; nothing is posted or sent to an AI service.
        </p>
        ${uiFeedback.linkedinMsg ? `<div class="auth-message ${uiFeedback.linkedinMsgType || "info"}" role="status">${esc(uiFeedback.linkedinMsg)}</div>` : ""}
      </div>

      <div class="linkedin-grid">
        ${days.map(({ key, label }) => {
          const draft = state.linkedinDrafts[key] || "";
          return `
            <article class="card linkedin-draft-card">
              <div class="card-header">
                <h3 class="card-title">${label} post</h3>
                <button type="button" class="btn btn-sm" data-copy-linkedin="${key}" ${draft.trim() ? "" : "disabled"}>Copy</button>
              </div>
              <textarea class="textarea linkedin-draft-textarea" id="linkedin-draft-${key}" data-linkedin-draft="${key}" aria-label="${label} LinkedIn post draft" rows="12" placeholder="Generate a draft from completed tasks, or write your own.">${esc(draft)}</textarea>
              <div class="linkedin-copy-status" id="linkedin-copy-status-${key}" role="status" aria-live="polite"></div>
            </article>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// ==========================================================================
// 8. Analytics
// ==========================================================================
function renderAnalytics() {
  const container = document.getElementById("view-analytics");
  const m = getMetrics();
  const certReceived = state.certificates.filter((c) => c.received).length;
  const projCompleted = state.projects.filter((p) => p.status === "Completed").length;

  const dailySeries = buildGraphSeries("daily");
  const weeklySeries = buildGraphSeries("weekly");
  const monthlySeries = buildGraphSeries("monthly");

  const subjects = [
    { name: "Python 28 Days", pct: m.pythonPct },
    ...state.roadmap.map((r) => ({ name: `${r.month}: ${r.title}`, pct: Number(r.progress) || 0 }))
  ];

  container.innerHTML = `
    <div class="section-stack">
      <div class="summary-banner">
        <div class="metric-pill">
          <div class="metric-value">${m.totalStudyHours} hrs</div>
          <div class="metric-label">Total Coding &amp; Study Hours</div>
        </div>
        <div class="metric-pill">
          <div class="metric-value">${state.certificates.length} (${certReceived} received)</div>
          <div class="metric-label">Certificate Count</div>
        </div>
        <div class="metric-pill">
          <div class="metric-value">${projCompleted} / ${state.projects.length}</div>
          <div class="metric-label">Completed Projects</div>
        </div>
        <div class="metric-pill">
          <div class="metric-value">${m.streak} day${m.streak === 1 ? "" : "s"}</div>
          <div class="metric-label">Current Streak</div>
        </div>
      </div>

      <div class="analytics-grid">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Daily Study Graph (Last 7 Days)</h3>
          </div>
          <div class="chart-box">${renderBarChartSVG(dailySeries, "#C9A45C")}</div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Weekly Study Graph (Last 4 Weeks)</h3>
          </div>
          <div class="chart-box">${renderBarChartSVG(weeklySeries, "#C9A45C")}</div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Monthly Study Graph (Last 6 Months)</h3>
          </div>
          <div class="chart-box">${renderBarChartSVG(monthlySeries, "#C9A45C")}</div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Subject-wise Completion</h3>
          </div>
          <div class="data-list">
            ${subjects.map((s) => `
              <div class="subject-row">
                <div class="subject-row-head">
                  <span>${esc(s.name)}</span>
                  <strong>${s.pct}%</strong>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${s.pct}%"></div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================================================
// 9. Settings
// ==========================================================================
function renderSettings() {
  const container = document.getElementById("view-settings");

  container.innerHTML = `
    <div class="section-stack">
      ${uiFeedback.settingsMsg ? `<div class="success-msg">${esc(uiFeedback.settingsMsg)}</div>` : ""}

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Account</h3>
            <div class="card-subtitle">${esc(activeSession?.user?.email || "")}</div>
          </div>
          <button type="button" class="btn btn-danger" id="logoutBtn">Log Out</button>
        </div>
        <form id="changePasswordForm" class="form-grid">
          <div class="field">
            <label for="settingsNewPassword">New password</label>
            <input class="input" id="settingsNewPassword" type="password" autocomplete="new-password" minlength="8" required />
          </div>
          <div class="field">
            <label for="settingsConfirmPassword">Confirm new password</label>
            <input class="input" id="settingsConfirmPassword" type="password" autocomplete="new-password" minlength="8" required />
          </div>
          <div class="field">
            <button type="submit" class="btn btn-primary">Change Password</button>
          </div>
          <p class="auth-message" id="settingsPasswordMessage" role="status" aria-live="polite"></p>
        </form>
      </div>

      <div class="analytics-grid">
        <!-- Goals & Profile -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Profile &amp; Daily Goals</h3>
          </div>
          <form id="settingsGoalsForm" class="section-stack">
            <div class="field">
              <label for="setUserName">Your Name</label>
              <input class="input" id="setUserName" type="text" value="${esc(state.settings.userName)}" required />
            </div>
            <div>
              <button type="button" class="btn btn-danger" id="removeProfilePhotoBtn" ${state.settings.profilePhoto ? "" : "disabled"}>
                Remove photo
              </button>
            </div>
            <div class="field">
              <label for="setHoursGoal">Daily Study Hours Goal</label>
              <input class="input" id="setHoursGoal" type="number" min="0.5" max="24" step="0.5" value="${state.settings.dailyHoursGoal}" required />
            </div>
            <div class="field">
              <label for="setTasksGoal">Daily Completed Tasks Goal</label>
              <input class="input" id="setTasksGoal" type="number" min="1" max="50" step="1" value="${state.settings.dailyTasksGoal}" required />
            </div>
            <div>
              <button type="submit" class="btn btn-primary">Save Goals</button>
            </div>
          </form>
        </div>

        <!-- Update Holiday Dates -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Holiday Dates (28 Days College Leave)</h3>
          </div>
          <form id="settingsHolidayForm" class="section-stack">
            <div class="field">
              <label for="setLeaveStart">College Leave Start Date</label>
              <input class="input" id="setLeaveStart" type="date" value="${esc(state.settings.collegeLeaveStart)}" />
            </div>
            <div class="field">
              <label for="setLeaveEnd">College Leave End Date</label>
              <input class="input" id="setLeaveEnd" type="date" value="${esc(state.settings.collegeLeaveEnd)}" />
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary">Save Dates</button>
              <button type="button" class="btn" id="generateLeaveBtn">Generate College Leave Days</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Edit Default Timetable & Add/Delete Recurring Tasks -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Edit Default Timetable</h3>
            <div class="card-subtitle">Manage recurring daily timetable slots and apply them to Daily Study Tracker</div>
          </div>
        </div>
        <form id="addTemplateForm" class="form-grid" style="margin-bottom:12px;">
          <div class="field">
            <label for="tplName">Task Name</label>
            <input class="input" id="tplName" type="text" placeholder="e.g., Morning Python Session" required />
          </div>
          <div class="field">
            <label for="tplStart">Start Time</label>
            <input class="input" id="tplStart" type="time" value="07:00" required />
          </div>
          <div class="field">
            <label for="tplEnd">End Time</label>
            <input class="input" id="tplEnd" type="time" value="08:30" required />
          </div>
          <div class="field">
            <label for="tplHours">Planned Hours</label>
            <input class="input" id="tplHours" type="number" min="0.25" max="24" step="0.25" value="1.5" required />
          </div>
          <div class="field">
            <button type="submit" class="btn btn-primary">+ Add Timetable Slot</button>
          </div>
        </form>
        <div class="data-list">
          ${
            state.settings.timetableTemplates.length
              ? state.settings.timetableTemplates.map((t) => `
                <div class="item-card">
                  <div class="item-main">
                    <div class="item-title">${esc(t.name)}</div>
                    <div class="item-meta">${esc(t.startTime)} - ${esc(t.endTime)} &middot; Planned: ${t.plannedHours}h</div>
                  </div>
                  <button type="button" class="btn btn-sm btn-danger" data-delete-template="${t.id}">Delete</button>
                </div>
              `).join("")
              : `<div class="empty-state">No default timetable slots yet. Add recurring tasks above.</div>`
          }
        </div>
      </div>

      <!-- Edit 6 Months Roadmap -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Edit 6 Months Roadmap</h3>
            <div class="card-subtitle">Customize monthly focus titles</div>
          </div>
          <button type="button" class="btn btn-sm" id="resetRoadmapBtn">Reset Roadmap Defaults</button>
        </div>
        <form id="editRoadmapForm" class="form-grid">
          ${state.roadmap.map((m) => `
            <div class="field">
              <label for="rmTitle-${m.id}">${esc(m.month)}</label>
              <input class="input" id="rmTitle-${m.id}" data-rm-edit="${m.id}" type="text" value="${esc(m.title)}" required />
            </div>
          `).join("")}
          <div class="field">
            <button type="submit" class="btn btn-primary">Update Roadmap</button>
          </div>
        </form>
      </div>

      <!-- Reset All Data -->
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Data Management</h3>
            <div class="card-subtitle">Export a backup or reset your account data</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${localStorage.getItem(getStorageKey())
              ? `<button type="button" class="btn" id="importLegacyDataBtn">Import Browser Data</button>`
              : ""}
            <button type="button" class="btn" id="exportOldDataBtn">Export Data</button>
            <button type="button" class="btn btn-danger" id="resetAllDataBtn">Reset All Data</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================================================
// Master Render & Navigation
// ==========================================================================
const SECTION_TITLES = {
  dashboard: () => `HELLO, ${(state.settings.userName || "Learner").toUpperCase()}!`,
  python: () => "PYTHON 28 DAYS",
  holidays: () => "HOLIDAY TRACKER",
  certificates: () => "FREE CERTIFICATES",
  roadmap: () => "6 MONTHS ROADMAP",
  projects: () => "PROJECT TRACKER",
  linkedin: () => "LINKEDIN DRAFTS",
  analytics: () => "ANALYTICS",
  settings: () => "SETTINGS"
};

const MOBILE_MAIN_SECTIONS = ["dashboard", "python", "roadmap", "projects"];

function closeMobileMoreMenu() {
  const menu = document.getElementById("mobileMoreMenu");
  const toggle = document.getElementById("mobileMoreToggle");
  if (menu) menu.hidden = true;
  if (toggle) toggle.setAttribute("aria-expanded", "false");
}

function renderCurrentView() {
  const titleEl = document.getElementById("pageTitle");
  if (titleEl && SECTION_TITLES[activeSection]) {
    titleEl.textContent = SECTION_TITLES[activeSection]();
  }

  renderProfilePhoto();
  const m = getMetrics();
  document.getElementById("sidebarUserName").textContent = state.settings.userName || "Learner";
  document.getElementById("sidebarStreakLabel").textContent = `${m.streak} day streak`;
  document.getElementById("sidebarDate").textContent = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const dot = document.getElementById("pendingDot");
  if (dot) dot.classList.toggle("visible", m.pendingTasks > 0);

  if (activeSection === "dashboard") renderDashboard();
  else if (activeSection === "python") renderPython28Days();
  else if (activeSection === "holidays") renderHolidayTracker();
  else if (activeSection === "certificates") renderFreeCertificates();
  else if (activeSection === "roadmap") renderSixMonthsRoadmap();
  else if (activeSection === "projects") renderProjectTracker();
  else if (activeSection === "linkedin") renderLinkedInDrafts();
  else if (activeSection === "analytics") renderAnalytics();
  else if (activeSection === "settings") renderSettings();
}

function switchSection(section) {
  if (!SECTION_TITLES[section]) return;
  activeSection = section;
  uiFeedback.certError = "";
  uiFeedback.settingsMsg = "";
  uiFeedback.linkedinMsg = "";
  uiFeedback.linkedinMsgType = "info";

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === section);
  });
  document.querySelectorAll(".view").forEach((v) => {
    v.classList.toggle("active", v.id === `view-${section}`);
  });
  const moreToggle = document.getElementById("mobileMoreToggle");
  if (moreToggle) moreToggle.classList.toggle("active", !MOBILE_MAIN_SECTIONS.includes(section));
  closeMobileMoreMenu();

  renderCurrentView();
}

// ==========================================================================
// Global Event Delegation
// ==========================================================================
document.addEventListener("click", async (e) => {
  const moreToggle = e.target.closest("#mobileMoreToggle");
  if (moreToggle) {
    const menu = document.getElementById("mobileMoreMenu");
    if (menu) {
      menu.hidden = !menu.hidden;
      moreToggle.setAttribute("aria-expanded", String(!menu.hidden));
    }
    return;
  }

  const menu = document.getElementById("mobileMoreMenu");
  if (menu && !menu.hidden && !e.target.closest("#mobileMoreMenu")) {
    closeMobileMoreMenu();
  }

  const navBtn = e.target.closest(".nav-item");
  if (navBtn) {
    switchSection(navBtn.dataset.section);
    return;
  }

  if (e.target.closest("#generateLinkedInDrafts")) {
    const completedItems = getCompletedLearningItems();
    if (!completedItems.length) {
      uiFeedback.linkedinMsg = "Complete a tracker item before generating a draft.";
      uiFeedback.linkedinMsgType = "error";
      renderLinkedInDrafts();
      return;
    }

    state.linkedinDrafts = {
      wednesday: buildLinkedInDraft("wednesday", completedItems),
      sunday: buildLinkedInDraft("sunday", completedItems)
    };
    saveState();
    uiFeedback.linkedinMsg = "Drafts generated from completed tracker items. Edit them before copying.";
    uiFeedback.linkedinMsgType = "success";
    renderLinkedInDrafts();
    return;
  }

  const copyLinkedInBtn = e.target.closest("[data-copy-linkedin]");
  if (copyLinkedInBtn) {
    const day = copyLinkedInBtn.dataset.copyLinkedin;
    const draft = document.getElementById(`linkedin-draft-${day}`);
    const status = document.getElementById(`linkedin-copy-status-${day}`);
    if (!draft || !status || !["wednesday", "sunday"].includes(day)) return;

    try {
      await copyLinkedInDraft(draft);
      status.textContent = "Copied to clipboard.";
    } catch (error) {
      status.textContent = `Copy failed: ${error.message || "Clipboard access was denied."}`;
    }
    return;
  }

  const startTaskBtn = e.target.closest("[data-start-task]");
  if (startTaskBtn) {
    searchQuery = "";
    const searchInput = document.getElementById("globalSearch");
    if (searchInput) searchInput.value = "";
    pythonFilter = "all";

    if (startTaskBtn.dataset.startTask === "daily") {
      const taskId = startTaskBtn.dataset.taskId;
      selectedDailyDate = getTodayISO();
      switchSection("python");
      setTimeout(() => {
        const taskElement = Array.from(document.querySelectorAll("[data-daily-focus]"))
          .find((element) => element.dataset.dailyFocus === taskId);
        taskElement?.scrollIntoView?.({ behavior: "smooth", block: "center" });
      }, 0);
    } else {
      const targetId = `python-task-${startTaskBtn.dataset.day}-${startTaskBtn.dataset.exerciseType}`;
      switchSection("python");
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView?.({ behavior: "smooth", block: "center" });
      }, 0);
    }
    return;
  }

  const gotoBtn = e.target.closest("[data-goto]");
  if (gotoBtn) {
    switchSection(gotoBtn.dataset.goto);
    return;
  }

  if (e.target.closest("#todayFocusBtn")) {
    switchSection("python");
    return;
  }
  if (e.target.closest("#quickSettingsBtn")) {
    switchSection("settings");
    return;
  }

  // Dashboard calendar click opens that date in the embedded Daily Study Tracker
  const calDayBtn = e.target.closest("[data-cal-date]");
  if (calDayBtn) {
    selectedDailyDate = calDayBtn.dataset.calDate;
    switchSection("python");
    return;
  }

  const graphBtn = e.target.closest("[data-graph-mode]");
  if (graphBtn) {
    dashboardGraphMode = graphBtn.dataset.graphMode;
    renderDashboard();
    return;
  }

  const pyFilterBtn = e.target.closest("[data-py-filter]");
  if (pyFilterBtn) {
    pythonFilter = pyFilterBtn.dataset.pyFilter;
    renderPython28Days();
    return;
  }

  const exerciseToggle = e.target.closest("[data-exercise-toggle]");
  if (exerciseToggle) {
    const day = state.pythonDays.find((item) => item.day === Number(exerciseToggle.dataset.exerciseToggle));
    const exercise = day?.exercises.find((item) => item.type === exerciseToggle.dataset.exerciseType);
    if (exercise) {
      exercise.done = !exercise.done;
      exercise.completedDate = exercise.done ? getTodayISO() : "";
      saveState();
      renderCurrentView();
    }
    return;
  }

  const holFilterBtn = e.target.closest("[data-hol-filter]");
  if (holFilterBtn) {
    holidayFilter = holFilterBtn.dataset.holFilter;
    renderHolidayTracker();
    return;
  }

  if (e.target.closest("#calPrevBtn")) {
    calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
    renderDashboard();
    return;
  }
  if (e.target.closest("#calNextBtn")) {
    calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
    renderDashboard();
    return;
  }

  // Toggle daily task from Dashboard pill
  const toggleDailyBtn = e.target.closest("[data-toggle-daily]");
  if (toggleDailyBtn) {
    const task = state.dailyTasks.find((t) => t.id === toggleDailyBtn.dataset.toggleDaily);
    if (task) {
      task.completed = !task.completed;
      saveState();
      renderCurrentView();
    }
    return;
  }

  // Delete daily task
  const delDaily = e.target.closest("[data-delete-daily]");
  if (delDaily) {
    state.dailyTasks = state.dailyTasks.filter((t) => t.id !== delDaily.dataset.deleteDaily);
    saveState();
    renderCurrentView();
    return;
  }

  // Apply default timetable templates to selectedDailyDate
  if (e.target.closest("#applyTemplateBtn")) {
    state.settings.timetableTemplates.forEach((tpl) => {
      const exists = state.dailyTasks.some(
        (t) => t.date === selectedDailyDate && t.name === tpl.name && t.startTime === tpl.startTime
      );
      if (!exists) {
        state.dailyTasks.push({
          id: makeId(),
          date: selectedDailyDate,
          name: tpl.name,
          startTime: tpl.startTime,
          endTime: tpl.endTime,
          plannedHours: tpl.plannedHours,
          actualHours: 0,
          completed: false
        });
      }
    });
    saveState();
    renderCurrentView();
    return;
  }

  // Holiday actions
  const toggleHol = e.target.closest("[data-toggle-hol-status]");
  if (toggleHol) {
    const h = state.holidays.find((x) => x.id === toggleHol.dataset.toggleHolStatus);
    if (h) {
      h.studyStatus = h.studyStatus === "studied" ? "rest" : "studied";
      if (h.studyStatus === "rest") h.studyHours = 0;
      saveState();
      renderCurrentView();
    }
    return;
  }

  const delHol = e.target.closest("[data-delete-hol]");
  if (delHol) {
    state.holidays = state.holidays.filter((x) => x.id !== delHol.dataset.deleteHol);
    saveState();
    renderCurrentView();
    return;
  }

  // Certificate actions
  const toggleCert = e.target.closest("[data-toggle-cert]");
  if (toggleCert) {
    const c = state.certificates.find((x) => x.id === toggleCert.dataset.toggleCert);
    if (c) {
      c.received = !c.received;
      saveState();
      renderCurrentView();
    }
    return;
  }

  const delCert = e.target.closest("[data-delete-cert]");
  if (delCert) {
    state.certificates = state.certificates.filter((x) => x.id !== delCert.dataset.deleteCert);
    saveState();
    renderCurrentView();
    return;
  }

  // Project delete
  const delProj = e.target.closest("[data-delete-project]");
  if (delProj) {
    state.projects = state.projects.filter((x) => x.id !== delProj.dataset.deleteProject);
    saveState();
    renderCurrentView();
    return;
  }

  // Settings: delete timetable template
  const delTpl = e.target.closest("[data-delete-template]");
  if (delTpl) {
    state.settings.timetableTemplates = state.settings.timetableTemplates.filter(
      (t) => t.id !== delTpl.dataset.deleteTemplate
    );
    saveState();
    renderSettings();
    return;
  }

  // Settings: generate up to 28 college leave days from configured dates
  if (e.target.closest("#generateLeaveBtn")) {
    const startVal = document.getElementById("setLeaveStart").value;
    const endVal = document.getElementById("setLeaveEnd").value;
    if (!startVal || !endVal || endVal < startVal) {
      uiFeedback.settingsMsg = "Please choose a valid start and end date for college leave.";
      renderSettings();
      return;
    }
    state.settings.collegeLeaveStart = startVal;
    state.settings.collegeLeaveEnd = endVal;
    const start = new Date(startVal + "T00:00:00");
    const end = new Date(endVal + "T00:00:00");
    let count = 0;
    const cur = new Date(start);
    while (cur <= end && count < 28) {
      const iso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, "0")}-${String(cur.getDate()).padStart(2, "0")}`;
      const exists = state.holidays.some((h) => h.date === iso && h.category === "28 days college leave");
      if (!exists) {
        state.holidays.push({
          id: makeId(),
          date: iso,
          title: `College Leave Day ${count + 1}`,
          category: "28 days college leave",
          studyStatus: "rest",
          studyHours: 0
        });
      }
      count += 1;
      cur.setDate(cur.getDate() + 1);
    }
    saveState();
    uiFeedback.settingsMsg = `Generated ${count} college leave day(s) in Holiday Tracker.`;
    renderSettings();
    return;
  }

  // Settings: reset roadmap defaults
  if (e.target.closest("#resetRoadmapBtn")) {
    state.roadmap = state.roadmap.map((m, i) => ({
      ...m,
      title: SIX_MONTH_DEFAULTS[i] ? SIX_MONTH_DEFAULTS[i].title : m.title
    }));
    saveState();
    uiFeedback.settingsMsg = "Roadmap titles reset to default 6-month plan.";
    renderSettings();
    return;
  }

  // Export the current account data as a JSON backup
  if (e.target.closest("#exportOldDataBtn")) {
    const payload = {
      app: "Learntrack",
      exportedAt: new Date().toISOString(),
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "learntrack-backup.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(downloadUrl);
    uiFeedback.settingsMsg = "Learntrack data exported successfully.";
    renderSettings();
    return;
  }

  if (e.target.closest("#importLegacyDataBtn")) {
    const raw = localStorage.getItem(getStorageKey());
    if (!raw) return;
    const confirmation = hasCloudState
      ? "Replace this account's current tracker data with the browser copy? Export a backup first if you need both versions. Continue only if this browser data belongs to you."
      : "Import the tracker data previously saved in this browser into the signed-in account? This uploads it to Supabase. Continue only if this data belongs to you.";
    if (!window.confirm(confirmation)) {
      return;
    }
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = null;
    await saveQueue;
    try {
      const importedState = normalizeState(JSON.parse(raw));
      await window.supabase.data.saveTrackerState(importedState);
      state = importedState;
      hasCloudState = true;
      localStorage.removeItem(getStorageKey());
      uiFeedback.settingsMsg = "Previous browser data was imported into your account.";
      showSyncStatus("");
      renderCurrentView();
    } catch (error) {
      showSyncStatus(`Could not import browser data: ${error.message}`, "error");
      alert(`Could not import browser data: ${error.message}`);
    }
    return;
  }

  // Settings: reset all data
  if (e.target.closest("#resetAllDataBtn")) {
    localStorage.removeItem(getStorageKey());
    state = createDefaultState();
    hasCloudState = false;
    saveState();
    uiFeedback.settingsMsg = "All tracker data cleared back to 0%.";
    renderCurrentView();
    return;
  }

  // Remove the saved profile photo
  if (e.target.closest("#removeProfilePhotoBtn")) {
    state.settings.profilePhoto = "";
    saveState();
    uiFeedback.settingsMsg = "Profile photo removed.";
    renderProfilePhoto();
    renderSettings();
    return;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMobileMoreMenu();
});

document.addEventListener("change", (e) => {
  const exerciseLink = e.target.closest("[data-exercise-link]");
  if (exerciseLink) {
    const day = state.pythonDays.find((item) => item.day === Number(exerciseLink.dataset.exerciseLink));
    const exercise = day?.exercises.find((item) => item.type === exerciseLink.dataset.exerciseType);
    if (exercise) {
      exercise.githubLink = exerciseLink.value.trim();
      saveState();
    }
    return;
  }

  // Python 28 Days checklist checkbox
  const pyCheck = e.target.closest("[data-py-check]");
  if (pyCheck) {
    const dayNum = Number(pyCheck.dataset.pyCheck);
    const key = pyCheck.dataset.key;
    const dayObj = state.pythonDays.find((d) => d.day === dayNum);
    if (dayObj) {
      dayObj.checklist[key] = pyCheck.checked;
      dayObj.completedDates[key] = pyCheck.checked ? getTodayISO() : "";
      saveState();
      renderCurrentView();
    }
    return;
  }

  // Python 28 Days actual hours input
  const pyHours = e.target.closest("[data-py-hours]");
  if (pyHours) {
    const dayNum = Number(pyHours.dataset.pyHours);
    const dayObj = state.pythonDays.find((d) => d.day === dayNum);
    if (dayObj) {
      const prevHours = Number(dayObj.actualHours) || 0;
      const nextHours = Math.max(0, Number(pyHours.value) || 0);
      const delta = nextHours - prevHours;
      dayObj.actualHours = nextHours;
      const today = getTodayISO();
      dayObj.hoursDate = today;
      state.pythonHoursLog[today] = Math.max(0, (Number(state.pythonHoursLog[today]) || 0) + delta);
      saveState();
      renderCurrentView();
    }
    return;
  }

  // Daily date picker
  if (e.target.id === "dailyDatePicker") {
    selectedDailyDate = e.target.value || getTodayISO();
    renderDailyTracker();
    return;
  }

  // Auto-calculate planned hours when start/end time change in Daily or Settings forms
  if (e.target.id === "dtStart" || e.target.id === "dtEnd") {
    const hrs = calcTimeDiffHours(
      document.getElementById("dtStart").value,
      document.getElementById("dtEnd").value
    );
    if (hrs > 0) document.getElementById("dtPlanned").value = hrs;
    return;
  }
  if (e.target.id === "tplStart" || e.target.id === "tplEnd") {
    const hrs = calcTimeDiffHours(
      document.getElementById("tplStart").value,
      document.getElementById("tplEnd").value
    );
    if (hrs > 0) document.getElementById("tplHours").value = hrs;
    return;
  }

  // Daily Study Tracker checkbox & actual hours
  const dailyCb = e.target.closest("[data-toggle-daily-cb]");
  if (dailyCb) {
    const task = state.dailyTasks.find((t) => t.id === dailyCb.dataset.toggleDailyCb);
    if (task) {
      task.completed = dailyCb.checked;
      saveState();
      renderCurrentView();
    }
    return;
  }

  const dailyActual = e.target.closest("[data-daily-actual]");
  if (dailyActual) {
    const task = state.dailyTasks.find((t) => t.id === dailyActual.dataset.dailyActual);
    if (task) {
      task.actualHours = Math.max(0, Number(dailyActual.value) || 0);
      saveState();
      renderCurrentView();
    }
    return;
  }

  // Holiday study hours
  const holHours = e.target.closest("[data-hol-hours]");
  if (holHours) {
    const h = state.holidays.find((x) => x.id === holHours.dataset.holHours);
    if (h) {
      h.studyHours = Math.max(0, Number(holHours.value) || 0);
      saveState();
      renderCurrentView();
    }
    return;
  }

  // Roadmap progress & notes
  const rmProg = e.target.closest("[data-roadmap-progress]");
  if (rmProg) {
    const rm = state.roadmap.find((m) => m.id === Number(rmProg.dataset.roadmapProgress));
    if (rm) {
      rm.progress = Number(rmProg.value) || 0;
      saveState();
      renderSixMonthsRoadmap();
    }
    return;
  }

  const rmNotes = e.target.closest("[data-roadmap-notes]");
  if (rmNotes) {
    const rm = state.roadmap.find((m) => m.id === Number(rmNotes.dataset.roadmapNotes));
    if (rm) {
      rm.notes = rmNotes.value;
      saveState();
    }
    return;
  }

  const miniProjectField = e.target.closest("[data-mini-project-field]");
  if (miniProjectField) {
    const project = state.projectSchedule.find((item) => item.id === miniProjectField.dataset.miniProjectId);
    const fieldMap = { name: "name", githubLink: "githubLink", demoLink: "demoLink" };
    const field = fieldMap[miniProjectField.dataset.miniProjectField];
    if (project && field) {
      project[field] = miniProjectField.value.trim();
      saveState();
      if (field === "name") {
        const card = miniProjectField.closest(".day-card");
        const title = card?.querySelector(".day-topic");
        if (title) title.textContent = project.name || "Mini project";
        const status = card?.querySelector("[data-mini-project-status]");
        if (status) status.disabled = !project.name;
      }
    }
    return;
  }

  const miniProjectStatus = e.target.closest("[data-mini-project-status]");
  if (miniProjectStatus) {
    const project = state.projectSchedule.find((item) => item.id === miniProjectStatus.dataset.miniProjectStatus);
    if (project) {
      if (miniProjectStatus.value !== "Planned" && !project.name) {
        alert("Add a project name before changing its status.");
        renderProjectTracker();
        return;
      }
      project.status = miniProjectStatus.value;
      saveState();
      renderProjectTracker();
    }
    return;
  }

  // Project status dropdown
  const projStatus = e.target.closest("[data-project-status]");
  if (projStatus) {
    const p = state.projects.find((x) => x.id === projStatus.dataset.projectStatus);
    if (p) {
      p.status = projStatus.value;
      saveState();
      renderProjectTracker();
    }
  }
});

document.addEventListener("input", (e) => {
  const draftField = e.target.closest("[data-linkedin-draft]");
  if (!draftField) return;
  const day = draftField.dataset.linkedinDraft;
  if (!["wednesday", "sunday"].includes(day)) return;

  state.linkedinDrafts[day] = draftField.value;
  saveState();
  const copyButton = document.querySelector(`[data-copy-linkedin="${day}"]`);
  if (copyButton) copyButton.disabled = !draftField.value.trim();
});

document.addEventListener("submit", (e) => {
  e.preventDefault();

  // Add Daily Task
  if (e.target.id === "addDailyTaskForm") {
    state.dailyTasks.push({
      id: makeId(),
      date: selectedDailyDate,
      name: document.getElementById("dtName").value.trim(),
      startTime: document.getElementById("dtStart").value,
      endTime: document.getElementById("dtEnd").value,
      plannedHours: Math.max(0, Number(document.getElementById("dtPlanned").value) || 0),
      actualHours: Math.max(0, Number(document.getElementById("dtActual").value) || 0),
      completed: false
    });
    saveState();
    renderCurrentView();
    return;
  }

  // Add Holiday
  if (e.target.id === "addHolidayForm") {
    const studyStatus = document.getElementById("holStatus").value;
    state.holidays.push({
      id: makeId(),
      date: document.getElementById("holDate").value,
      title: document.getElementById("holTitle").value.trim(),
      category: document.getElementById("holCategory").value,
      studyStatus,
      studyHours: studyStatus === "studied" ? Math.max(0, Number(document.getElementById("holHours").value) || 0) : 0
    });
    saveState();
    renderHolidayTracker();
    return;
  }

  // Add Free Certificate (Strict ₹0 validation)
  if (e.target.id === "addCertForm") {
    const courseFee = Number(document.getElementById("certCourseFee").value);
    const certFee = Number(document.getElementById("certFee").value);

    if (courseFee !== 0 || certFee !== 0 || Number.isNaN(courseFee) || Number.isNaN(certFee)) {
      uiFeedback.certError = "Rejected: Only completely free courses where both Course Fee (₹0) and Certificate Fee (₹0) are ₹0 are allowed.";
      renderFreeCertificates();
      return;
    }

    uiFeedback.certError = "";
    state.certificates.push({
      id: makeId(),
      courseName: document.getElementById("certCourse").value.trim(),
      platform: document.getElementById("certPlatform").value.trim(),
      duration: document.getElementById("certDuration").value.trim(),
      courseFee: 0,
      certificateFee: 0,
      startDate: document.getElementById("certStart").value,
      completionDate: document.getElementById("certEnd").value,
      received: document.getElementById("certReceived").value === "yes",
      link: document.getElementById("certLink").value.trim()
    });
    saveState();
    renderFreeCertificates();
    return;
  }

  // Add Project
  if (e.target.id === "addProjectForm") {
    state.projects.push({
      id: makeId(),
      name: document.getElementById("projName").value.trim(),
      technology: document.getElementById("projTech").value.trim(),
      startDate: document.getElementById("projStart").value,
      deadline: document.getElementById("projDeadline").value,
      status: document.getElementById("projStatus").value,
      githubLink: document.getElementById("projGithub").value.trim(),
      liveLink: document.getElementById("projLive").value.trim()
    });
    saveState();
    renderProjectTracker();
    return;
  }

  // Settings: Save Goals
  if (e.target.id === "settingsGoalsForm") {
    state.settings.userName = document.getElementById("setUserName").value.trim() || "Learner";
    state.settings.dailyHoursGoal = Math.max(0.5, Number(document.getElementById("setHoursGoal").value) || 2);
    state.settings.dailyTasksGoal = Math.max(1, Number(document.getElementById("setTasksGoal").value) || 3);
    saveState();
    uiFeedback.settingsMsg = "Profile & goals saved.";
    renderCurrentView();
    return;
  }

  // Settings: Save Holiday Dates
  if (e.target.id === "settingsHolidayForm") {
    state.settings.collegeLeaveStart = document.getElementById("setLeaveStart").value;
    state.settings.collegeLeaveEnd = document.getElementById("setLeaveEnd").value;
    saveState();
    uiFeedback.settingsMsg = "Holiday dates saved.";
    renderSettings();
    return;
  }

  // Settings: Add Timetable Template
  if (e.target.id === "addTemplateForm") {
    state.settings.timetableTemplates.push({
      id: makeId(),
      name: document.getElementById("tplName").value.trim(),
      startTime: document.getElementById("tplStart").value,
      endTime: document.getElementById("tplEnd").value,
      plannedHours: Math.max(0.25, Number(document.getElementById("tplHours").value) || 1)
    });
    saveState();
    uiFeedback.settingsMsg = "Default timetable slot added.";
    renderSettings();
    return;
  }

  // Settings: Update Roadmap Titles
  if (e.target.id === "editRoadmapForm") {
    document.querySelectorAll("[data-rm-edit]").forEach((input) => {
      const id = Number(input.dataset.rmEdit);
      const rm = state.roadmap.find((m) => m.id === id);
      if (rm && input.value.trim()) {
        rm.title = input.value.trim();
      }
    });
    saveState();
    uiFeedback.settingsMsg = "6 Months Roadmap updated.";
    renderSettings();
  }
});

document.getElementById("globalSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCurrentView();
});

const PROFILE_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4"></circle>
    <path d="M5 20c0-3.8 3.1-6 7-6s7 2.2 7 6"></path>
  </svg>
`;

function renderProfilePhoto() {
  const avatar = document.getElementById("profileAvatar");
  if (!avatar) return;

  if (state.settings.profilePhoto) {
    avatar.innerHTML = `<img src="${state.settings.profilePhoto}" alt="Profile photo" />`;
  } else {
    avatar.innerHTML = PROFILE_ICON_SVG;
  }
}

function resizeProfilePhoto(file) {
  if (!["image/jpeg", "image/png"].includes(file.type)) {
    alert("Please choose a JPG or PNG image.");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const size = 256;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;

      const context = canvas.getContext("2d");
      if (!context) {
        alert("This browser could not process the image.");
        return;
      }

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, size, size);

      const cropSize = Math.min(image.naturalWidth, image.naturalHeight);
      const sourceX = (image.naturalWidth - cropSize) / 2;
      const sourceY = (image.naturalHeight - cropSize) / 2;
      context.drawImage(
        image,
        sourceX,
        sourceY,
        cropSize,
        cropSize,
        0,
        0,
        size,
        size
      );

      const resizedPhoto = canvas.toDataURL("image/jpeg", 0.82);
      state.settings.profilePhoto = resizedPhoto;

      try {
        saveState();
        renderProfilePhoto();
        uiFeedback.settingsMsg = "Profile photo saved.";
        if (activeSection === "settings") renderSettings();
      } catch (error) {
        state.settings.profilePhoto = "";
        alert("The photo could not be saved in browser storage. Please try a smaller image.");
      }
    };
    image.onerror = () => alert("The selected image could not be opened.");
    image.src = reader.result;
  };
  reader.onerror = () => alert("The selected image could not be read.");
  reader.readAsDataURL(file);
}

document.getElementById("profileAvatar").addEventListener("click", () => {
  document.getElementById("profilePhotoInput").click();
});

document.getElementById("profilePhotoInput").addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (file) resizeProfilePhoto(file);
  event.target.value = "";
});

initializeAuthFlow();
