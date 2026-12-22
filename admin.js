(() => {
  const config = window.SUPABASE_CONFIG || {};
  const baseUrl = typeof config.url === "string" ? config.url.replace(/\/+$/, "") : "";
  const anonKey = typeof config.anonKey === "string" ? config.anonKey : "";
  const loginForm = document.getElementById("loginForm");
  const editor = document.getElementById("editor");
  const status = document.getElementById("status");
  const frame = document.getElementById("contentSource");
  const trackSelect = document.getElementById("trackSelect");
  const lessonSelect = document.getElementById("lessonSelect");
  const lessonForm = document.getElementById("lessonForm");
  let token = "";
  let content = null;
  let selectedLessonIndex = null;

  const field = id => document.getElementById(id);
  const clone = value => JSON.parse(JSON.stringify(value));
  const currentTrack = () => content.tracks.find(track => track.id === trackSelect.value);
  const currentGuides = () => content.lessonGuides[trackSelect.value];

  function showStatus(message, isError) {
    status.textContent = message;
    status.className = isError ? "error" : "";
  }

  async function responseError(response) {
    const body = await response.text();
    return body || `HTTP ${response.status}`;
  }

  function getDefaultContent() {
    return new Promise((resolve, reject) => {
      let settled = false;
      const read = () => {
        if (settled) return;
        const source = frame.contentWindow && frame.contentWindow.APP_CONTENT;
        if (!source) {
          settled = true;
          reject(new Error("تعذر قراءة المنهج الأساسي من الموقع."));
          return;
        }
        settled = true;
        resolve(clone(source));
      };
      frame.addEventListener("load", read, { once: true });
      if (frame.contentDocument && frame.contentDocument.readyState === "complete") {
        window.setTimeout(read, 0);
      }
    });
  }

  function validateContent(value) {
    if (!value || !Array.isArray(value.tracks) || !value.lessonGuides) {
      throw new Error("بيانات المحتوى غير مكتملة.");
    }
    for (const track of value.tracks) {
      const guides = value.lessonGuides[track.id];
      if (!track.id || !Array.isArray(track.ch) || !Array.isArray(guides) ||
          track.ch.length !== guides.length) {
        throw new Error(`تعذر التحقق من دروس مسار ${track.name || track.id}.`);
      }
      for (const lesson of track.ch) {
        if (!lesson.uid || !lesson.t || !Array.isArray(lesson.p) ||
            !Array.isArray(lesson.q) || !lesson.q.length) {
          throw new Error("يوجد درس ناقص البيانات؛ لم يتم تحميل التعديلات.");
        }
      }
    }
  }

  async function loadContent() {
    const response = await fetch(
      `${baseUrl}/rest/v1/site_content?select=content&id=eq.1`,
      { headers: { apikey: anonKey, Authorization: `Bearer ${token}` } }
    );
    if (!response.ok) throw new Error(`تعذر قراءة المحتوى: ${await responseError(response)}`);
    const rows = await response.json();
    content = rows.length ? rows[0].content : await getDefaultContent();
    validateContent(content);
    renderTracks();
    editor.hidden = false;
    loginForm.hidden = true;
    showStatus(rows.length
      ? "تم تحميل المحتوى المنشور."
      : "لم يُحفظ محتوى بعد؛ سيبدأ الموقع بالمنهج الموجود في الملفات.", false);
  }

  function renderTracks() {
    trackSelect.replaceChildren();
    content.tracks.forEach(track => {
      const option = document.createElement("option");
      option.value = track.id;
      option.textContent = track.name;
      trackSelect.append(option);
    });
    renderLessons();
  }

  function renderLessons(preferredIndex) {
    const track = currentTrack();
    lessonSelect.replaceChildren();
    const prompt = document.createElement("option");
    prompt.value = "";
    prompt.textContent = "اختر درسًا";
    lessonSelect.append(prompt);
    track.ch.forEach((lesson, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = `${index + 1}. ${lesson.t}`;
      lessonSelect.append(option);
    });
    selectedLessonIndex = Number.isInteger(preferredIndex) ? preferredIndex : null;
    lessonSelect.value = selectedLessonIndex === null ? "" : String(selectedLessonIndex);
    fillForm();
  }

  function fillForm() {
    const isNew = selectedLessonIndex === null;
    const lesson = isNew ? null : currentTrack().ch[selectedLessonIndex];
    const guide = isNew ? null : currentGuides()[selectedLessonIndex];
    const question = lesson && lesson.q[0] ? lesson.q[0] : [];
    field("title").value = lesson ? lesson.t : "";
    field("level").value = lesson ? lesson.l : "مبتدئ";
    field("explanation").value = lesson ? lesson.p.join("\n\n") : "";
    field("example").value = lesson ? (lesson.c || lesson.example || "") : "";
    field("practice").value = guide ? guide.practice : "";
    field("question").value = question[0] || "";
    field("correctAnswer").value = question[1] || "";
    field("wrongAnswer1").value = question[2] || "";
    field("wrongAnswer2").value = question[3] || "";
    document.getElementById("deleteLesson").hidden =
      isNew || currentTrack().ch.length <= 1;
  }

  async function saveContent() {
    validateContent(content);
    const response = await fetch(
      `${baseUrl}/rest/v1/site_content?on_conflict=id`,
      {
        method: "POST",
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=representation"
        },
        body: JSON.stringify({ id: 1, content })
      }
    );
    if (!response.ok) throw new Error(`لم يُنشر التعديل: ${await responseError(response)}`);
  }

  function updateLessonFromForm() {
    const track = currentTrack();
    const guides = currentGuides();
    const title = field("title").value.trim();
    const explanation = field("explanation").value.trim();
    const example = field("example").value;
    const practice = field("practice").value.trim();
    const question = field("question").value.trim();
    const correct = field("correctAnswer").value.trim();
    const wrong1 = field("wrongAnswer1").value.trim();
    const wrong2 = field("wrongAnswer2").value.trim();
    let lesson;
    let guide;

    if (selectedLessonIndex === null) {
      lesson = {
        uid: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        t: title,
        l: field("level").value,
        p: explanation.split(/\n\s*\n/).filter(Boolean),
        c: example,
        q: [[question, correct, wrong1, wrong2]]
      };
      guide = {
        concepts: [["فكرة الدرس", explanation]],
        practice
      };
      track.ch.push(lesson);
      guides.push(guide);
      selectedLessonIndex = track.ch.length - 1;
    } else {
      lesson = track.ch[selectedLessonIndex];
      guide = guides[selectedLessonIndex];
      lesson.t = title;
      lesson.l = field("level").value;
      lesson.p = explanation.split(/\n\s*\n/).filter(Boolean);
      lesson.c = example;
      delete lesson.example;
      if (!Array.isArray(lesson.q) || !lesson.q.length) lesson.q = [];
      lesson.q[0] = [question, correct, wrong1, wrong2];
      if (!Array.isArray(guide.concepts) || !guide.concepts.length) {
        guide.concepts = [];
      }
      guide.concepts[0] = ["فكرة الدرس", explanation];
      guide.practice = practice;
    }
    return selectedLessonIndex;
  }

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    showStatus("جارٍ تسجيل الدخول...", false);
    try {
      const response = await fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: {
          apikey: anonKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: field("email").value.trim(),
          password: field("password").value
        })
      });
      if (!response.ok) throw new Error(`فشل تسجيل الدخول: ${await responseError(response)}`);
      const session = await response.json();
      token = session.access_token;
      await loadContent();
      field("password").value = "";
    } catch (error) {
      showStatus(error.message, true);
    }
  });

  trackSelect.addEventListener("change", () => renderLessons());
  lessonSelect.addEventListener("change", () => {
    selectedLessonIndex = lessonSelect.value === "" ? null : Number(lessonSelect.value);
    fillForm();
  });
  document.getElementById("newLesson").addEventListener("click", () => {
    selectedLessonIndex = null;
    lessonSelect.value = "";
    fillForm();
    field("title").focus();
    showStatus("اكتب بيانات الدرس ثم اضغط «حفظ ونشر».", false);
  });
  lessonForm.addEventListener("submit", async event => {
    event.preventDefault();
    try {
      const index = updateLessonFromForm();
      await saveContent();
      renderLessons(index);
      showStatus("تم حفظ الدرس ونشره. سيظهر للزوار عند تحديث الموقع.", false);
    } catch (error) {
      showStatus(error.message, true);
    }
  });
  document.getElementById("deleteLesson").addEventListener("click", async () => {
    if (selectedLessonIndex === null || currentTrack().ch.length <= 1) return;
    if (!window.confirm("هل تريد حذف هذا الدرس من الموقع؟")) return;
    const index = selectedLessonIndex;
    const [lesson] = currentTrack().ch.splice(index, 1);
    const [guide] = currentGuides().splice(index, 1);
    try {
      await saveContent();
      renderLessons();
      showStatus(`تم حذف «${lesson.t}» ونشر التعديل.`, false);
    } catch (error) {
      currentTrack().ch.splice(index, 0, lesson);
      currentGuides().splice(index, 0, guide);
      renderLessons(index);
      showStatus(error.message, true);
    }
  });
  document.getElementById("logout").addEventListener("click", () => {
    token = "";
    content = null;
    editor.hidden = true;
    loginForm.hidden = false;
    showStatus("تم تسجيل الخروج.", false);
  });

  if (!/^https:\/\//.test(baseUrl) || !anonKey) {
    document.getElementById("configWarning").hidden = false;
    loginForm.hidden = true;
    showStatus("لوحة الإدارة غير مهيأة بعد.", true);
  }
})();
