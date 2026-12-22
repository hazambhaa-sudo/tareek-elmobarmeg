const lessons = [
  {
    id: "html-structure", title: "شكل صفحة HTML", topic: "HTML", level: "مبتدئ",
    intro: "HTML بتحدد معنى أجزاء الصفحة: عنوان، فقرة، رابط، وصورة. ابدأ بمحتوى واضح قبل ما تفكر في الألوان.",
    concept: "العنصر بيتكوّن من وسم بداية ومحتوى ووسم نهاية. بعض العناصر، مثل img، لا تحتاج وسم نهاية.",
    code: "<h1>أول صفحة ليا</h1>\n<p>أنا بتعلم أعمل مواقع.</p>\n<a href=\"#lessons\">ابدأ التعلم</a>",
    practice: "غيّر العنوان والفقرة لنص من كتابتك.",
    question: "أي وسم مناسب للعنوان الرئيسي؟",
    options: ["<h1>", "<p>", "<footer>"], answer: "<h1>"
  },
  {
    id: "semantic-html", title: "قسّم الصفحة لمعانيها", topic: "HTML", level: "مبتدئ",
    intro: "العناصر الدلالية تشرح وظيفة الجزء للمتصفح ولأدوات المساعدة، فتخلي الصفحة أسهل للفهم والصيانة.",
    concept: "استخدم header للرأس وnav للتنقل وmain للمحتوى الأساسي وfooter للتذييل.",
    code: "<header>اسم الموقع</header>\n<nav><a href=\"#home\">الرئيسية</a></nav>\n<main id=\"home\"><h1>أهلًا بيك</h1></main>\n<footer>حقوق الموقع</footer>",
    practice: "قسّم صفحة بسيطة عندك إلى رأس وتنقل ومحتوى وتذييل.",
    question: "أي عنصر يحتوي المحتوى الرئيسي للصفحة؟",
    options: ["<main>", "<nav>", "<footer>"], answer: "<main>"
  },
  {
    id: "css-colors", title: "الألوان والمسافات", topic: "CSS", level: "مبتدئ",
    intro: "CSS تغيّر مظهر HTML. اربط ملف التنسيق بالصفحة، ثم اختار ألوانًا مقروءة ومسافات مريحة.",
    concept: "الخاصية تحدد ما الذي يتغير، والقيمة تحدد النتيجة؛ مثل color للنص وpadding للمساحة الداخلية.",
    code: "body {\n  color: #172338;\n  background: #f5f7fb;\n  font-family: Arial, sans-serif;\n}\n.card {\n  padding: 16px;\n  border-radius: 12px;\n}",
    practice: "غيّر لون الخلفية وأضف مساحة داخلية لبطاقة.",
    question: "أي خاصية تضيف مساحة داخل العنصر؟",
    options: ["padding", "href", "src"], answer: "padding"
  },
  {
    id: "css-layout", title: "رتّب العناصر بـ Flexbox", topic: "CSS", level: "مبتدئ",
    intro: "Flexbox يساعد على ترتيب العناصر ومحاذاتها في صف أو عمود بدل تحريك كل عنصر يدويًا.",
    concept: "فعّل display:flex على الحاوية؛ استخدم gap للمسافة وjustify-content لتوزيع العناصر.",
    code: ".menu {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}",
    practice: "رتّب اسم الموقع وروابطه في صف، ثم جرّب تغيير المسافة بينهم.",
    question: "أين نضع display:flex عادةً؟",
    options: ["على الحاوية التي تضم العناصر", "على كل حرف في النص", "داخل وسم title"], answer: "على الحاوية التي تضم العناصر"
  },
  {
    id: "responsive", title: "خلّي الموقع يناسب الموبايل", topic: "CSS", level: "مبتدئ",
    intro: "الشاشة الصغيرة تحتاج تخطيطًا مرنًا؛ تجنب عرضًا ثابتًا يجبر الزائر على التحريك يمينًا ويسارًا.",
    concept: "media query تطبق تنسيقًا عند عرض شاشة معين، وminmax يساعد الشبكة على التكيف.",
    code: ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}",
    practice: "افتح الصفحة على شاشة ضيقة وتأكد أن البطاقات تتحول إلى عمود واحد.",
    question: "ما الهدف من التصميم المتجاوب؟",
    options: ["مناسبة الصفحة لأحجام الشاشات", "تشغيل الصفحة بلا HTML", "إخفاء كل النصوص"], answer: "مناسبة الصفحة لأحجام الشاشات"
  },
  {
    id: "javascript-click", title: "خلّي الزر يستجيب", topic: "JavaScript", level: "مبتدئ",
    intro: "JavaScript تضيف سلوكًا للصفحة. نختار العنصر ثم نربط به وظيفة تعمل عند حدوث فعل.",
    concept: "addEventListener تستمع لحدث مثل click وتنفّذ الوظيفة عند وقوعه.",
    code: "const button = document.querySelector(\"#hello\");\nbutton.addEventListener(\"click\", () => {\n  button.textContent = \"أهلًا بيك!\";\n});",
    practice: "أضف زرًا يبدل نصه عند الضغط عليه.",
    question: "أي حدث نستخدمه عند ضغط الزر؟",
    options: ["click", "color", "href"], answer: "click"
  },
  {
    id: "javascript-data", title: "اعرض بيانات بأمان", topic: "JavaScript", level: "مبتدئ",
    intro: "خزّن البيانات في مصفوفة واصنع عناصر الصفحة منها. اعرض نص المستخدم كنص عادي بدل تفسيره كـ HTML.",
    concept: "textContent يضع نصًا داخل العنصر؛ أما innerHTML فيفسر القيمة كوسوم HTML.",
    code: "const title = document.createElement(\"h2\");\ntitle.textContent = \"درس جديد\";\ndocument.querySelector(\"main\").append(title);",
    practice: "أنشئ عنوان درس من قيمة متغير وأضفه إلى main.",
    question: "ما الخيار الأنسب لعرض نص كتبه المستخدم بأمان؟",
    options: ["textContent", "innerHTML دائمًا", "eval"], answer: "textContent"
  },
  {
    id: "javascript-progress", title: "احفظ التقدم على الجهاز", topic: "JavaScript", level: "مبتدئ",
    intro: "localStorage تحفظ قيمًا نصية في المتصفح نفسه؛ لا تستخدمها لحفظ كلمات المرور أو أسرار الحسابات.",
    concept: "حوّل الكائن إلى نص باستخدام JSON.stringify، ثم أعده إلى كائن باستخدام JSON.parse.",
    code: "const progress = { completed: 3 };\nlocalStorage.setItem(\"progress\", JSON.stringify(progress));\nconst saved = JSON.parse(localStorage.getItem(\"progress\") || \"{}\");",
    practice: "احفظ عدد درس مكتمل، ثم أعد تحميل الصفحة وتحقق من بقاء القيمة.",
    question: "هل localStorage تُزامن التقدم تلقائيًا بين جهازين؟",
    options: ["لا، تحفظ محليًا في المتصفح", "نعم دائمًا عبر الإنترنت", "تحفظ داخل ملف CSS"], answer: "لا، تحفظ محليًا في المتصفح"
  }
];

const list = document.querySelector("#lesson-list");
const view = document.querySelector("#lesson-view");
const search = document.querySelector("#lesson-search");
const filterButtons = document.querySelectorAll(".filter");
const progressText = document.querySelector("#progress-text");
const progressBar = document.querySelector("#progress-bar");
const storageKey = "step-learning-progress";
let completed = [];
let activeFilter = "all";

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(saved)) completed = saved.filter(id => lessons.some(lesson => lesson.id === id));
} catch (error) {
  console.warn("Could not read saved lesson progress.", error);
}

function updateProgress() {
  progressText.textContent = `${completed.length} من ${lessons.length} دروس`;
  progressBar.value = completed.length;
}

function renderLessons() {
  const query = search.value.trim().toLocaleLowerCase("ar");
  const visible = lessons.filter(lesson => {
    const matchesFilter = activeFilter === "all" || lesson.topic === activeFilter;
    const searchable = `${lesson.title} ${lesson.topic} ${lesson.intro} ${lesson.concept}`.toLocaleLowerCase("ar");
    return matchesFilter && searchable.includes(query);
  });

  list.replaceChildren();
  visible.forEach(lesson => {
    const card = document.createElement("article");
    card.className = "lesson-card";
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = lesson.topic;
    const title = document.createElement("h3");
    title.textContent = lesson.title;
    const detail = document.createElement("p");
    detail.textContent = lesson.intro;
    const open = document.createElement("button");
    open.type = "button";
    open.className = "open-lesson";
    open.textContent = completed.includes(lesson.id) ? "راجع الدرس ✓" : "افتح الدرس";
    open.addEventListener("click", () => renderLesson(lesson));
    card.append(badge, title, detail, open);
    list.append(card);
  });

  if (!visible.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "مفيش دروس مطابقة للبحث.";
    list.append(empty);
  }
}

function renderLesson(lesson) {
  view.replaceChildren();
  view.hidden = false;
  const heading = document.createElement("div");
  heading.className = "lesson-heading";
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = `${lesson.topic} · ${lesson.level}`;
  const title = document.createElement("h2");
  title.textContent = lesson.title;
  const intro = document.createElement("p");
  intro.textContent = lesson.intro;
  heading.append(badge, title, intro);

  const concept = document.createElement("aside");
  concept.className = "concept";
  const conceptTitle = document.createElement("h3");
  conceptTitle.textContent = "الفكرة ببساطة";
  const conceptText = document.createElement("p");
  conceptText.textContent = lesson.concept;
  concept.append(conceptTitle, conceptText);

  const exampleTitle = document.createElement("h3");
  exampleTitle.textContent = "مثال";
  const example = document.createElement("pre");
  example.dir = "ltr";
  example.textContent = lesson.code;

  const practice = document.createElement("aside");
  practice.className = "practice";
  const practiceTitle = document.createElement("strong");
  practiceTitle.textContent = "جرّب بنفسك";
  const practiceText = document.createElement("p");
  practiceText.textContent = lesson.practice;
  practice.append(practiceTitle, practiceText);

  const form = document.createElement("form");
  form.className = "quiz";
  const question = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = lesson.question;
  question.append(legend);
  lesson.options.forEach((option, index) => {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = `answer-${lesson.id}`;
    radio.value = option;
    radio.required = true;
    label.append(radio, document.createTextNode(` ${option}`));
    question.append(label);
  });
  const result = document.createElement("p");
  result.setAttribute("role", "status");
  result.setAttribute("aria-live", "polite");
  const submit = document.createElement("button");
  submit.className = "open-lesson";
  submit.textContent = "تحقق من إجابتي";
  form.append(question, submit, result);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const answer = new FormData(form).get(`answer-${lesson.id}`);
    if (answer !== lesson.answer) {
      result.className = "wrong";
      result.textContent = "لسه مش دي الإجابة. راجع الفكرة وجرب مرة تانية.";
      return;
    }

    if (!completed.includes(lesson.id)) completed.push(lesson.id);
    try {
      localStorage.setItem(storageKey, JSON.stringify(completed));
    } catch (error) {
      result.className = "wrong";
      result.textContent = "إجابتك صحيحة، لكن تعذر حفظ التقدم على هذا الجهاز.";
      updateProgress();
      return;
    }
    result.className = "correct";
    result.textContent = "إجابة صحيحة! كده خلصت الدرس. جرّب التمرين قبل ما تنتقل للي بعده.";
    updateProgress();
    renderLessons();
  });

  const close = document.createElement("button");
  close.type = "button";
  close.className = "text-button";
  close.textContent = "إغلاق الدرس";
  close.addEventListener("click", () => {
    view.hidden = true;
    view.replaceChildren();
    document.querySelector("#lessons").scrollIntoView({ behavior: "smooth" });
  });
  view.append(heading, concept, exampleTitle, example, practice, form, close);
  view.scrollIntoView({ behavior: "smooth", block: "start" });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderLessons();
  });
});

search.addEventListener("input", renderLessons);
document.querySelector("#reset-progress").addEventListener("click", () => {
  if (!completed.length || !window.confirm("تمسح تقدم الدروس المحفوظ على هذا الجهاز؟")) return;
  completed = [];
  try {
    localStorage.removeItem(storageKey);
  } catch (error) {
    console.error("Could not clear saved lesson progress.", error);
  }
  updateProgress();
  renderLessons();
});

const themeButton = document.querySelector("#theme-toggle");
try {
  if (localStorage.getItem("step-learning-theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch (error) {
  console.warn("Could not read saved theme.", error);
}
themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try {
    localStorage.setItem("step-learning-theme", dark ? "dark" : "light");
  } catch (error) {
    console.warn("Could not save theme preference.", error);
  }
});

updateProgress();
renderLessons();
