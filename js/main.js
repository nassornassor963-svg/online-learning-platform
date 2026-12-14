(function () {
  if ("serviceWorker" in navigator) {
    const serviceWorkerUrl = document.currentScript
      ? new URL("../sw.js", document.currentScript.src)
      : new URL("./sw.js", document.baseURI);
    window.addEventListener("load", () => {
      navigator.serviceWorker.register(serviceWorkerUrl.href, { scope: new URL("./", serviceWorkerUrl).href }).catch(error => {
        console.warn("Smart Learn could not enable offline access.", error);
      });
    });
  }

  let installPrompt = null;
  let installButton = null;
  let floatingInstallButton = null;

  function showInstallInstructions() {
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const message = isIos
      ? "On iPhone or iPad: tap Share, then choose Add to Home Screen."
      : "Open the browser menu and choose Install app or Add to Home screen.";
    window.alert(message);
  }

  function createHeaderInstallButton() {
    installButton = document.getElementById("nav-install-app");
    const labels = translations[selectedLanguage];
    installButton?.setAttribute("title", labels.downloadApp);
    installButton?.setAttribute("aria-label", labels.downloadApp);

    const heroInstallButton = document.getElementById("hero-download-app");
    heroInstallButton?.setAttribute("aria-label", labels.downloadApp);
    heroInstallButton?.setAttribute("title", labels.downloadApp);

    const isStandalone = window.matchMedia("(display-mode: standalone)").matches
      || window.matchMedia("(display-mode: minimal-ui)").matches
      || window.navigator.standalone === true;

    if (isStandalone) {
      installButton?.remove();
      heroInstallButton?.remove();
      return;
    }

    async function triggerInstall() {
      if (installPrompt) {
        installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        if (choice.outcome === "accepted") {
          localStorage.setItem("smart-learn-installed", "true");
          installButton?.remove();
          heroInstallButton?.remove();
          floatingInstallButton?.remove();
        }
        installPrompt = null;
        return;
      }
      showInstallInstructions();
    }

    installButton?.addEventListener("click", triggerInstall);
    heroInstallButton?.addEventListener("click", triggerInstall);

    floatingInstallButton = document.querySelector(".pwa-install-button");
    if (!floatingInstallButton) {
      floatingInstallButton = document.createElement("button");
      floatingInstallButton.type = "button";
      floatingInstallButton.className = "pwa-install-button";
      floatingInstallButton.textContent = labels.downloadApp;
      floatingInstallButton.setAttribute("aria-label", labels.downloadApp);
      document.body.appendChild(floatingInstallButton);
    }

    floatingInstallButton.addEventListener("click", async () => {
      if (installPrompt) {
        installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        if (choice.outcome === "accepted") {
          localStorage.setItem("smart-learn-installed", "true");
          installButton?.remove();
          floatingInstallButton?.remove();
        }
        installPrompt = null;
      } else {
        showInstallInstructions();
      }
    });
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    localStorage.setItem("smart-learn-installed", "true");
    installButton?.remove();
    floatingInstallButton?.remove();
  });

  const root = document.body;
  const isCoursePage = root.dataset.coursePage;
  const pagePrefix = isCoursePage ? "../" : "";
  const courses = window.SMART_LEARN_COURSES || [];

  const translations = {
    en: {
      home: "Home", courses: "Courses", about: "About", contact: "Contact",
      startLearning: "Start learning", downloadApp: "Download or install Smart Learn app",
      darkMode: "Switch to dark mode", lightMode: "Switch to light mode",
      languageLabel: "Language"
    },
    sw: {
      home: "Nyumbani", courses: "Kozi", about: "Kutuhusu", contact: "Wasiliana",
      startLearning: "Anza kujifunza", downloadApp: "Pakua au sakinisha Smart Learn",
      darkMode: "Badilisha hadi hali ya giza", lightMode: "Badilisha hadi hali ya nuru",
      languageLabel: "Lugha"
    },
    fr: {
      home: "Accueil", courses: "Cours", about: "À propos", contact: "Contact",
      startLearning: "Commencer à apprendre", downloadApp: "Télécharger ou installer Smart Learn",
      darkMode: "Passer en mode sombre", lightMode: "Passer en mode clair",
      languageLabel: "Langue"
    }
  };

  const pageTranslations = {
    sw: {
      "A better way to learn": "Njia bora ya kujifunza",
      "Small steps.": "Hatua ndogo.",
      "Big possibilities.": "Uwezekano mkubwa.",
      "Build skills for what comes next. Explore practical lessons, clear notes, and exercises made to help you learn with confidence.": "Jenga ujuzi wa kile kinachokuja baadaye. Gundua masomo ya vitendo, maelezo mafupi, na mazoezi yaliyoundwa kukusaidia kujifunza kwa ujasiri.",
      "Explore courses": "Gundua kozi",
      "How it works": "Jinsi inavyofanya kazi",
      "Find your starting point": "Pata sehemu yako ya kuanzia",
      "What would you like to learn?": "Ungependa kujifunza nini?",
      "Search": "Tafuta",
      "Your learning library": "Maktaba yako ya kujifunza",
      "Explore a new direction": "Gundua mwelekeo mpya",
      "All courses": "Kozi zote",
      "Built around you": "Imeundwa kukuzingatia",
      "Make learning part of your everyday.": "Fanya kujifunza kuwa sehemu ya maisha yako.",
      "Start learning": "Anza kujifunza",
      "Choose a course": "Chagua kozi",
      "Learn one topic at a time": "Jifunze somo moja kwa wakati",
      "Put it into practice": "Iweke katika vitendo",
      "Explore": "Gundua",
      "About us": "Kutuhusu",
      "Popular subjects": "Masomo maarufu",
      "Ready to learn something new?": "Uko tayari kujifunza jambo jipya?",
      "Find your course": "Tafuta kozi yako",
      "Made for learners, wherever you are.": "Imetengenezwa kwa wanaojifunza, popote ulipo.",
      "Try “Java”, “HTML” or “budgeting”": "Jaribu “Java”, “HTML” au “utawala wa bajeti”"
    },
    fr: {
      "A better way to learn": "Une meilleure façon d'apprendre",
      "Small steps.": "Petits pas.",
      "Big possibilities.": "De grandes possibilités.",
      "Build skills for what comes next. Explore practical lessons, clear notes, and exercises made to help you learn with confidence.": "Développez les compétences nécessaires pour la suite. Explorez des leçons pratiques, des notes claires et des exercices conçus pour apprendre avec confiance.",
      "Explore courses": "Découvrir les cours",
      "How it works": "Comment ça marche",
      "Find your starting point": "Trouvez votre point de départ",
      "What would you like to learn?": "Que souhaitez-vous apprendre ?",
      "Search": "Rechercher",
      "Your learning library": "Votre bibliothèque d'apprentissage",
      "Explore a new direction": "Explorez une nouvelle voie",
      "All courses": "Tous les cours",
      "Built around you": "Pensé pour vous",
      "Make learning part of your everyday.": "Intégrez l'apprentissage à votre quotidien.",
      "Start learning": "Commencer à apprendre",
      "Choose a course": "Choisissez un cours",
      "Learn one topic at a time": "Apprendre un sujet à la fois",
      "Put it into practice": "Passez à la pratique",
      "Explore": "Explorer",
      "About us": "À propos",
      "Popular subjects": "Sujets populaires",
      "Ready to learn something new?": "Prêt à apprendre quelque chose de nouveau ?",
      "Find your course": "Trouver votre cours",
      "Made for learners, wherever you are.": "Pour les apprenants, où qu'ils soient.",
      "Try “Java”, “HTML” or “budgeting”": "Essayez « Java », « HTML » ou « gestion budgétaire »"
    }
  };

  let selectedLanguage = "en";
  try { selectedLanguage = localStorage.getItem("smart-learn-language") || "en"; } catch (error) {}
  if (!translations[selectedLanguage]) selectedLanguage = "en";

  function applyPageTranslations() {
    const langMap = pageTranslations[selectedLanguage] || {};
    document.documentElement.lang = selectedLanguage === "sw" ? "sw" : selectedLanguage;
    const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let textNode = textWalker.nextNode();
    while (textNode) {
      const source = textNode.textContent.trim();
      if (langMap[source]) textNode.textContent = textNode.textContent.replace(source, langMap[source]);
      textNode = textWalker.nextNode();
    }
    document.querySelectorAll("[placeholder]").forEach(element => {
      const placeholder = element.getAttribute("placeholder");
      if (placeholder && langMap[placeholder]) element.setAttribute("placeholder", langMap[placeholder]);
    });
  }

  function header() {
    const active = location.pathname.split("/").pop() || "index.html";
    const labels = translations[selectedLanguage];
    const links = [["index.html", labels.home], ["courses.html", labels.courses], ["about.html", labels.about], ["contact.html", labels.contact]];
    return `<header class="site-header"><div class="container nav-wrap">
      <a class="brand" href="${pagePrefix}index.html" aria-label="Smart Learn home"><span class="brand-mark">S<span>.</span></span><span class="brand-name">smart<span>learn</span><small>ONLINE LEARNING</small></span></a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Open navigation menu" aria-expanded="false"><span></span><span></span></button>
      <nav class="main-nav" id="main-nav" aria-label="Main navigation">${links.map(([href, label]) => `<a href="${pagePrefix}${href}"${active === href ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
      <div class="nav-actions"><label class="language-picker"><span class="language-globe" aria-hidden="true">◎</span><span class="sr-only">${labels.languageLabel}</span><select id="language-select" aria-label="${labels.languageLabel}"><option value="en"${selectedLanguage === "en" ? " selected" : ""}>English</option><option value="sw"${selectedLanguage === "sw" ? " selected" : ""}>Kiswahili</option><option value="fr"${selectedLanguage === "fr" ? " selected" : ""}>Français</option></select></label><button class="nav-install-app" id="nav-install-app" type="button" aria-label="${labels.downloadApp}" title="Download app"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 20h14"/></svg></button><button class="theme-toggle" id="theme-toggle" aria-label="Switch to dark mode" title="Toggle color theme"><span class="theme-glyph">◐</span></button><a class="button button-small button-primary nav-cta" href="${pagePrefix}courses.html">${labels.startLearning} <span>→</span></a></div>
    </div></header>`;
  }
  function footer() {
    return `<footer class="site-footer"><div class="container footer-grid"><div><a class="brand footer-brand" href="${pagePrefix}index.html"><span class="brand-mark">S<span>.</span></span><span class="brand-name">smart<span>learn</span><small>ONLINE LEARNING</small></span></a><p class="footer-blurb">Curiosity, meet clarity. Learn useful skills one topic at a time.</p></div><div class="footer-links"><strong>Explore</strong><a href="${pagePrefix}courses.html">All courses</a><a href="${pagePrefix}about.html">About us</a><a href="${pagePrefix}contact.html">Contact</a></div><div class="footer-links"><strong>Popular subjects</strong><a href="${pagePrefix}pages/java.html">Java Programming</a><a href="${pagePrefix}pages/web-development.html">Web Development</a><a href="${pagePrefix}pages/financial-management.html">Financial Management</a></div><div class="footer-cta"><p>Ready to learn something new?</p><a class="text-link" href="${pagePrefix}courses.html">Find your course <span>→</span></a></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} Smart Learn</span><span>Made for learners, wherever you are.</span></div></footer>`;
  }
  document.getElementById("site-header")?.insertAdjacentHTML("afterbegin", header());
  document.getElementById("site-footer")?.insertAdjacentHTML("afterbegin", footer());
  createHeaderInstallButton();

  const languageSelect = document.getElementById("language-select");
  languageSelect?.addEventListener("change", event => {
    selectedLanguage = event.target.value;
    try { localStorage.setItem("smart-learn-language", selectedLanguage); } catch (error) {}
    location.reload();
  });
  applyPageTranslations();

  const themeToggle = document.getElementById("theme-toggle");
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("smart-learn-theme") || "light"; } catch (error) { console.warn("Smart Learn could not read the saved theme.", error); }
  if (savedTheme === "dark") root.dataset.theme = "dark";
  function syncThemeButton() {
    if (!themeToggle) return;
    const dark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
    themeToggle.title = `Switch to ${dark ? "light" : "dark"} mode`;
    themeToggle.querySelector(".theme-glyph").textContent = dark ? "☼" : "◐";
  }
  syncThemeButton();
  themeToggle?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("smart-learn-theme", root.dataset.theme); } catch (error) { console.warn("Smart Learn could not save the selected theme.", error); }
    syncThemeButton();
  });
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    nav?.classList.toggle("is-open", open);
  });

  function card(course) {
    const progress = window.SmartLearnProgress?.courseProgress(course) || { done: 0, total: course.topics.length, percent: 0 };
    return `<article class="course-card" data-category="${course.category}" data-search="${(course.title + " " + course.description + " " + course.topics.map(topic => topic.title).join(" ")).toLowerCase()}">
      <div class="course-art ${course.color}"><span class="course-icon">${course.icon}</span><span class="course-level">${course.level}</span><span class="art-decoration"></span></div>
      <div class="course-card-body"><div class="course-card-meta"><span>${course.category === "business" ? "BUSINESS" : "TECHNOLOGY"}</span><span>${course.topics.length} lessons</span></div><h3>${course.title}</h3><p>${course.description}</p>
        <div class="course-card-progress"><span>${progress.done} of ${progress.total} topics complete</span><div class="progress-track"><span style="width:${progress.percent}%"></span></div></div>
        <a class="course-card-link" href="pages/${course.id}.html">View course <span aria-hidden="true">→</span></a>
      </div></article>`;
  }
  const featured = document.getElementById("featured-course-list");
  if (featured) featured.innerHTML = courses.slice(0, 3).map(card).join("");
  const courseList = document.getElementById("course-list");
  if (courseList) {
    const search = document.getElementById("course-search");
    const chips = Array.from(document.querySelectorAll(".filter-chip"));
    const clear = document.querySelector(".clear-search");
    const empty = document.getElementById("empty-state");
    const count = document.getElementById("results-count");
    let category = "all";
    function updateCourses() {
      if (search.value === "" && new URLSearchParams(location.search).has("q") && !search.dataset.initialized) {
        search.value = new URLSearchParams(location.search).get("q");
        search.dataset.initialized = "true";
      }
      const value = (search.value || "").trim().toLowerCase();
      const results = courses.filter(course => (category === "all" || course.category === category) && (!value || `${course.title} ${course.description} ${course.topics.map(topic => topic.title).join(" ")}`.toLowerCase().includes(value)));
      courseList.innerHTML = results.map(card).join("");
      empty.hidden = results.length !== 0;
      count.textContent = `${results.length} ${results.length === 1 ? "course" : "courses"}${value ? ` matching “${search.value.trim()}”` : ""}`;
      clear.hidden = !search.value;
    }
    search.addEventListener("input", updateCourses);
    clear.addEventListener("click", () => { search.value = ""; updateCourses(); search.focus(); });
    chips.forEach(chip => chip.addEventListener("click", () => {
      category = chip.dataset.filter;
      chips.forEach(item => item.classList.toggle("is-active", item === chip));
      updateCourses();
    }));
    document.getElementById("reset-search")?.addEventListener("click", () => {
      category = "all"; search.value = "";
      chips.forEach(item => item.classList.toggle("is-active", item.dataset.filter === "all"));
      updateCourses();
    });
    const initialQuery = new URLSearchParams(location.search).get("q");
    if (initialQuery) search.value = initialQuery;
    updateCourses();
  }

  if (isCoursePage) renderCourse(isCoursePage, pagePrefix);

  function renderCourse(courseId, prefix) {
    const course = courses.find(item => item.id === courseId);
    const container = document.getElementById("course-app");
    if (!course || !container) return;
    const progress = window.SmartLearnProgress;
    const requested = Number.parseInt(new URLSearchParams(location.search).get("topic") || "0", 10);
    let current = Number.isInteger(requested) && requested >= 0 && requested < course.topics.length ? requested : 0;
    let query = "";
    container.innerHTML = `<section class="course-reader-heading"><a class="back-link" href="${prefix}courses.html">← All courses</a><div class="reader-title-row"><div><p class="eyebrow">${course.category === "business" ? "BUSINESS" : "TECHNOLOGY"} · ${course.level}</p><h1>${course.title}</h1><p>${course.description}</p></div><span class="course-icon reader-icon ${course.color}">${course.icon}</span></div></section>
      <div class="reader-layout"><aside class="lesson-sidebar"><div class="sidebar-head"><h2>Course contents</h2><button class="sidebar-expand" id="sidebar-expand" type="button">Collapse all</button></div><label class="lesson-search"><span aria-hidden="true">⌕</span><span class="sr-only">Search topics</span><input id="lesson-search" type="search" placeholder="Find a topic"></label><div class="lesson-list" id="lesson-list"></div><div class="sidebar-progress"><div class="progress-label"><span>Your progress</span><strong id="sidebar-percent">0%</strong></div><div class="progress-track"><span id="sidebar-bar"></span></div><small id="sidebar-count"></small></div></aside>
      <article class="lesson-content" id="lesson-content" aria-live="polite"></article></div>`;
    const list = document.getElementById("lesson-list");
    function renderList() {
      const filtered = course.topics.map((topic, index) => ({ topic, index })).filter(item => item.topic.title.toLowerCase().includes(query) || item.topic.summary.toLowerCase().includes(query));
      list.innerHTML = filtered.length ? filtered.map(({ topic, index }) => {
        const done = progress.isCompleted(`${course.id}:${index}`);
        return `<button class="lesson-nav-item${index === current ? " is-active" : ""}" type="button" data-index="${index}" aria-current="${index === current ? "page" : "false"}"><span class="lesson-state">${done ? "✓" : String(index + 1).padStart(2, "0")}</span><span>${topic.title}</span><span class="lesson-chevron">›</span></button>`;
      }).join("") : `<p class="lesson-no-results">No topics match “${query}”.</p>`;
      list.querySelectorAll("[data-index]").forEach(button => button.addEventListener("click", () => {
        current = Number(button.dataset.index);
        renderLesson();
        renderList();
        history.replaceState(null, "", `${location.pathname}?topic=${current}`);
      }));
      const state = progress.courseProgress(course);
      document.getElementById("sidebar-percent").textContent = `${state.percent}%`;
      document.getElementById("sidebar-bar").style.width = `${state.percent}%`;
      document.getElementById("sidebar-count").textContent = `${state.done} of ${state.total} topics completed`;
    }
    function renderLesson() {
      const topic = course.topics[current];
      const topicId = `${course.id}:${current}`;
      const completed = progress.isCompleted(topicId);
      const bookmarked = progress.isBookmarked(topicId);
      const realLifeScenarios = {
        java: "unapotengeneza programu ya kukokotoa alama za wanafunzi",
        "web-development": "unapotengeneza tovuti rahisi ya shule au biashara",
        "professional-ethics": "unapoamua namna ya kutunza taarifa za watumiaji",
        virtualization: "unapotumia kompyuta moja kutengeneza mazingira kadhaa tofauti",
        "financial-management": "unapoanza mradi mdogo na kupangilia matumizi na mapato"
      };
      const scenario = realLifeScenarios[course.id];
      const exampleText = topic.example || [
        `Mfano rahisi: ${topic.title}`,
        `${topic.summary.replace(/\.$/, "")} — fikiri ukiwa ${scenario}.`,
        "",
        "Hatua za kuelewa:",
        `1. Tambua tatizo: ${topic.summary}`,
        `2. Tumia dhana ya "${topic.title}" katika hali hiyo.`,
        "3. Chunguza matokeo na uulize: je, suluhisho hili linasaidia?"
      ].join("\n");
      const canPreview = course.id === "web-development" && Boolean(topic.example);
      const displayExample = exampleText.replace(/\\n/g, "\n");
      const exampleLines = displayExample.split("\n").map(line => `<span class="example-line">${escapeHtml(line || " ")}</span>`).join("");
      const examples = `<section class="example-block ${topic.example ? "" : "text-example"}"><div class="example-heading"><span>EXAMPLE</span><span>${topic.example ? '<button type="button" class="copy-code" id="copy-code">Copy code</button>' : 'Real-life example'}</span></div><pre><code>${exampleLines}</code></pre>${canPreview ? '<div class="example-preview"><iframe id="example-preview" title="Live example preview" sandbox="allow-scripts"></iframe></div>' : ""}</section>`;
      const exerciseItems = topic.exercises || [
        `Andika mfano mmoja wa "${topic.title}" ukiwa ${scenario}.`,
        `Eleza kwa sentensi 2-3 kwa nini dhana hii ni muhimu.`,
        `Orodhesha hatua tatu unazofuata, kisha ulinganishe na maelezo ya somo hili.`,
        `Jaribu kuifafanua kwa mtu asiyeijua dhana hii tayari.`
      ];
      const exercises = `<section class="takeaways practice-block"><h3>Try it yourself</h3><ol>${exerciseItems.map(exercise => `<li>${exercise}</li>`).join("")}</ol></section>`;
      document.getElementById("lesson-content").innerHTML = `<div class="lesson-topline"><span>LESSON ${String(current + 1).padStart(2, "0")} <i> / </i> ${String(course.topics.length).padStart(2, "0")}</span><div class="lesson-actions"><button class="icon-action${bookmarked ? " is-saved" : ""}" id="bookmark-topic" type="button" aria-pressed="${bookmarked}"><span aria-hidden="true">${bookmarked ? "★" : "☆"}</span> ${bookmarked ? "Saved" : "Bookmark"}</button></div></div>
        <h2>${topic.title}</h2><p class="lesson-lead">${topic.summary}</p><div class="lesson-notes">${topic.notes.map(note => `<p>${note}</p>`).join("")}</div>${examples}${exercises}
        <section class="takeaways"><h3>Key takeaways</h3><ul>${topic.takeaways.map(point => `<li>${point}</li>`).join("")}</ul></section>
        <div class="lesson-complete"><label><input id="mark-complete" type="checkbox" ${completed ? "checked" : ""}><span class="custom-check" aria-hidden="true"></span><span><strong>${completed ? "Topic completed" : "Mark this topic complete"}</strong><small>Your progress is saved on this device.</small></span></label></div>
        <div class="lesson-pagination"><button id="previous-topic" class="button button-secondary" type="button" ${current === 0 ? "disabled" : ""}><span>←</span> Previous topic</button><a class="quiz-link" href="${prefix}quiz.html?course=${course.id}">Test your knowledge <span>↗</span></a><button id="next-topic" class="button button-primary" type="button" ${current === course.topics.length - 1 ? "disabled" : ""}>Next topic <span>→</span></button></div>`;
      const preview = document.getElementById("example-preview");
      if (preview) {
        let previewDocument = topic.example.replace(/\\n/g, "\n");
        if (topic.title === "CSS") {
          previewDocument = `<style>${topic.example}</style><article class="card"><h2>Example card</h2><p>This content is styled with the CSS above.</p></article>`;
        } else if (topic.title === "JavaScript") {
          previewDocument = `<button id="greet">Greet me</button><p id="message"></p><script>${topic.example.replace("</script>", "<\\/script>")}<\/script>`;
        }
        preview.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font:16px/1.6 system-ui,sans-serif;padding:20px;color:#24304a}.card{max-width:420px;padding:1.5rem;border:1px solid #dce4ef;border-radius:1rem;box-shadow:0 10px 24px #182a5520}</style></head><body>${previewDocument}</body></html>`;
      }
      document.getElementById("mark-complete").addEventListener("change", event => {
        progress.setCompleted(topicId, event.target.checked);
        renderList();
        renderLesson();
      });
      document.getElementById("bookmark-topic").addEventListener("click", () => {
        progress.setBookmarked(topicId, !progress.isBookmarked(topicId));
        renderLesson();
      });
      document.getElementById("previous-topic").addEventListener("click", () => changeTopic(current - 1));
      document.getElementById("next-topic").addEventListener("click", () => changeTopic(current + 1));
      document.getElementById("copy-code")?.addEventListener("click", async event => {
        try {
          await navigator.clipboard.writeText(topic.example.replace(/\\n/g, "\n"));
          event.currentTarget.textContent = "Copied!";
        } catch (error) {
          event.currentTarget.textContent = "Select code to copy";
          console.warn("Smart Learn could not access the clipboard.", error);
        }
      });
    }
    function changeTopic(index) {
      if (index < 0 || index >= course.topics.length) return;
      current = index;
      renderList(); renderLesson();
      history.replaceState(null, "", `${location.pathname}?topic=${current}`);
      document.querySelector(".lesson-content").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    document.getElementById("lesson-search").addEventListener("input", event => {
      query = event.target.value.trim().toLowerCase();
      renderList();
    });
    let collapsed = false;
    document.getElementById("sidebar-expand").addEventListener("click", event => {
      collapsed = !collapsed;
      event.currentTarget.textContent = collapsed ? "Expand all" : "Collapse all";
      list.classList.toggle("is-collapsed", collapsed);
    });
    renderList(); renderLesson();
  }
  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  }

  const quizRoot = document.getElementById("quiz-app");
  if (quizRoot) renderQuiz(quizRoot);
  function renderQuiz(target) {
    const selectedCourse = new URLSearchParams(location.search).get("course");
    const course = courses.find(item => item.id === selectedCourse);
    const questions = (window.SMART_LEARN_QUIZ || []).filter(item => !course || item.course === course.id);
    const quizQuestions = questions.length ? questions : window.SMART_LEARN_QUIZ;
    target.innerHTML = `<div class="quiz-heading"><a class="back-link" href="${course ? `pages/${course.id}.html` : "courses.html"}">← ${course ? "Back to course" : "All courses"}</a><p class="eyebrow">Quick knowledge check</p><h1>${course ? `${course.title} quiz` : "Check what you know."}</h1><p class="muted">Choose one answer for each question. You’ll see your score, correct answers, and explanations when you submit.</p><div class="quiz-meter"><span id="quiz-count">Question 1 of ${quizQuestions.length}</span><div class="progress-track"><span id="quiz-progress"></span></div></div></div><form id="quiz-form" class="quiz-form">${quizQuestions.map((item, index) => `<fieldset class="quiz-question" data-question="${index}"><legend><span class="question-number">QUESTION ${String(index + 1).padStart(2, "0")}</span><strong>${item.question}</strong></legend><div class="answer-options">${item.options.map((option, optionIndex) => `<label class="answer-option"><input type="radio" name="question-${index}" value="${optionIndex}" required><span class="answer-radio"></span><span>${option.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span></label>`).join("")}</div></fieldset>`).join("")}<button class="button button-primary" type="submit">Submit answers <span>→</span></button></form><section class="quiz-results" id="quiz-results" hidden aria-live="polite"></section>`;
    const form = document.getElementById("quiz-form");
    form.addEventListener("change", () => {
      const answered = quizQuestions.filter((_, index) => form.querySelector(`input[name="question-${index}"]:checked`)).length;
      document.getElementById("quiz-count").textContent = `${answered} of ${quizQuestions.length} answered`;
      document.getElementById("quiz-progress").style.width = `${answered / quizQuestions.length * 100}%`;
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      const results = quizQuestions.map((item, index) => {
        const picked = Number(form.querySelector(`input[name="question-${index}"]:checked`).value);
        return { item, picked, correct: picked === item.answer };
      });
      const score = results.filter(result => result.correct).length;
      const resultPanel = document.getElementById("quiz-results");
      resultPanel.hidden = false;
      resultPanel.innerHTML = `<div class="score-card"><span class="eyebrow">YOUR RESULT</span><strong>${score}<small> / ${results.length}</small></strong><p>${score === results.length ? "Excellent work — you got every answer right." : score >= Math.ceil(results.length * .7) ? "Great effort. Review the notes for anything you missed." : "A good start. Revisit the lessons and try again."}</p><button class="button button-secondary" id="retry-quiz" type="button">Try again</button></div><div class="answer-review"><h2>Answer review</h2>${results.map((result, index) => `<article class="answer-review-item ${result.correct ? "answer-correct" : "answer-incorrect"}"><h3><span>${result.correct ? "✓" : "×"}</span>${result.item.question}</h3><p><strong>Correct answer:</strong> ${result.item.options[result.item.answer].replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>${!result.correct ? `<p><strong>Your answer:</strong> ${result.item.options[result.picked].replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>` : ""}<p>${result.item.explanation}</p></article>`).join("")}</div>`;
      resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("retry-quiz").addEventListener("click", () => { form.reset(); resultPanel.hidden = true; document.getElementById("quiz-progress").style.width = "0"; document.getElementById("quiz-count").textContent = `Question 1 of ${quizQuestions.length}`; window.scrollTo({ top: 0, behavior: "smooth" }); });
    });
  }

  const contact = document.getElementById("contact-form");
  contact?.addEventListener("submit", event => {
    event.preventDefault();
    if (!contact.reportValidity()) return;
    const fields = new FormData(contact);
    const subject = encodeURIComponent(`Smart Learn message from ${fields.get("name")}`);
    const body = encodeURIComponent(`Name: ${fields.get("name")}\nEmail: ${fields.get("email")}\n\n${fields.get("message")}`);
    document.getElementById("form-feedback").textContent = "Opening your email app. Your message is not stored on this website.";
    location.href = `mailto:hello@smartlearn.example?subject=${subject}&body=${body}`;
  });
})();
