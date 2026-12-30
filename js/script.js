(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const STORAGE_LANG = "stn_portfolio_lang";
  const STORAGE_THEME = "stn_portfolio_theme";

  let currentLang = localStorage.getItem(STORAGE_LANG) || "en";
  if (currentLang !== "en" && currentLang !== "fa") currentLang = "en";

  let currentTheme = localStorage.getItem(STORAGE_THEME) || "dark";
  let currentFilter = "all";
  let currentPage = "about";
  let githubRepoMeta = {}; // Live stars / updated date keyed by repo name

  const ICONS = {
    github: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>`,
    telegram: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
    instagram: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg>`,
    mail: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 7 10-7"/></svg>`,
    terminal: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    sparkles: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
    layers: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    code: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    cpu: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    arrowUpRight: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`,
    star: `<svg class="icon" style="width:13px;height:13px" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function t(val) {
    if (val && typeof val === "object" && ("en" in val || "fa" in val)) {
      return val[currentLang] ?? val.en ?? "";
    }
    return val ?? "";
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || data.ui[currentLang].copied);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg || data.ui[currentLang].copied);
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem(STORAGE_THEME, currentTheme);
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        currentTheme === "light" ? "#f4f1ea" : "#0f0f11"
      );
    }
  }

  function switchPage(pageId, updateHash = true) {
    const validPages = ["about", "projects", "journey", "skills", "contact"];
    if (!validPages.includes(pageId)) pageId = "about";
    currentPage = pageId;

    $$("[data-page]").forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.page === pageId);
    });
    $$("[data-nav-link]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.navLink === pageId);
    });

    if (updateHash && location.hash !== `#${pageId}`) {
      history.replaceState(null, "", `#${pageId}`);
    }

    if (pageId === "skills") animateSkillBars();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function animateSkillBars() {
    $$(".skill-fill").forEach((bar) => {
      bar.style.width = "0%";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          bar.style.width = bar.dataset.level + "%";
        });
      });
    });
  }

  function renderSidebar() {
    const ui = data.ui[currentLang];
    const p = data.profile;

    $("#profileName").textContent = t(p.name);
    $("#profileRole").textContent = t(p.role);
    $("#profileStatus").textContent = t(p.status);
    $("#profileLocation").textContent = t(p.location);
    $("#profileEmailLink").textContent = p.email;
    $("#profileEmailLink").href = `mailto:${p.email}`;

    $("#emailLabel").textContent = ui.emailLabel;
    $("#locationLabel").textContent = ui.locationLabel;
    $("#githubLabel").textContent = ui.githubLabel;

    $("#langLabel").textContent = ui.langToggle;
    $("#langToggle").setAttribute("aria-label", ui.langToggleAria);
    $("#themeToggle").setAttribute("aria-label", ui.themeToggleAria);

    const sidebar = $("#sidebar");
    const moreLabel = sidebar.classList.contains("active")
      ? ui.hideContacts
      : ui.showContacts;
    $("#infoMoreLabel").textContent = moreLabel;
    $("#infoMoreBtn").setAttribute("aria-label", moreLabel);

    const ctaBtn = $("#primaryCtaBtn");
    const ctaLabel = $("#primaryCtaLabel");
    if (p.cvUrl) {
      ctaLabel.textContent = ui.downloadCv;
      ctaBtn.href = p.cvUrl;
      ctaBtn.setAttribute("download", "");
      ctaBtn.onclick = null;
    } else {
      ctaLabel.textContent = ui.contactCta;
      ctaBtn.href = "#contact";
      ctaBtn.removeAttribute("download");
      ctaBtn.onclick = (e) => {
        e.preventDefault();
        switchPage("contact");
      };
    }

    $("#sidebarSocials").innerHTML = p.socials
      .map(
        (s) => `
        <li>
          <a class="social-link" href="${s.url}" ${
          s.id !== "email" ? 'target="_blank" rel="noopener noreferrer"' : ""
        } aria-label="${s.label}" title="${s.label}">
            ${ICONS[s.icon] || ICONS.github}
          </a>
        </li>`
      )
      .join("");
  }

  function renderNav() {
    const ui = data.ui[currentLang];
    $$("[data-nav-link]").forEach((btn) => {
      const key = btn.dataset.navLink;
      btn.textContent = ui.nav[key];
    });
  }

  function renderAbout() {
    const ui = data.ui[currentLang].about;
    $("#aboutTitle").textContent = ui.title;
    $("#heroBadge").textContent = ui.badge;
    $("#heroTagline").textContent = t(data.profile.tagline);

    $("#aboutParagraphs").innerHTML = ui.paragraphs
      .map((para) => `<p>${para}</p>`)
      .join("");

    $("#aboutStats").innerHTML = ui.stats
      .map((s) => {
        let val = s.value;
        if (s.id === "stat-repos" && githubRepoMeta.__count) {
          val =
            currentLang === "fa"
              ? toPersianDigits(String(githubRepoMeta.__count))
              : String(githubRepoMeta.__count);
        }
        return `
        <div class="stat-card spotlight-card">
          <div class="stat-value">${val}</div>
          <div class="stat-label">${s.label}</div>
        </div>`;
      })
      .join("");

    $("#interestsTitle").textContent = ui.interestsTitle;
    $("#interestsGrid").innerHTML = data.interests
      .map(
        (item) => `
        <li class="interest-card spotlight-card">
          <div class="icon-box" aria-hidden="true">${ICONS[item.icon] || ICONS.code}</div>
          <div>
            <h4 class="interest-title">${t(item.title)}</h4>
            <p class="interest-desc">${t(item.desc)}</p>
          </div>
        </li>`
      )
      .join("");

    $("#focusTitle").textContent = ui.focusTitle;
    $("#focusText").textContent = ui.focusText;
  }

  function renderProjects() {
    const ui = data.ui[currentLang].projects;
    $("#projectsTitle").textContent = ui.title;
    $("#projectsSubtitle").textContent = ui.subtitle;
    $("#projectsTimelineTitle").textContent = ui.timelineTitle;

    $("#projectFilters").innerHTML = ui.filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-btn ${currentFilter === f.id ? "active" : ""}"
          data-filter="${f.id}"
          role="tab"
          aria-selected="${currentFilter === f.id}"
        >${f.label}</button>`
      )
      .join("");

    $$("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        renderProjects();
      });
    });

    const filtered =
      currentFilter === "all"
        ? data.projects
        : data.projects.filter((p) => p.categories.includes(currentFilter));

    $("#projectsGrid").innerHTML = filtered
      .map((proj) => {
        const meta = githubRepoMeta[proj.repo];
        const starsHtml =
          meta && typeof meta.stars === "number"
            ? `<span style="display:inline-flex;align-items:center;gap:4px">${ICONS.star} ${meta.stars}</span>`
            : `<span>${proj.year}</span>`;

        return `
        <article class="project-card spotlight-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="${t(proj.title)}">
          <div class="project-cover">
            <img src="${proj.image}" alt="${t(proj.title)}" loading="lazy" />
            <span class="project-badge">${t(proj.badge)}</span>
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span>${proj.year}</span>
              ${starsHtml}
            </div>
            <h3 class="project-title">${t(proj.title)}</h3>
            <p class="project-desc">${t(proj.summary)}</p>
            <div class="tag-list">
              ${proj.tags.map((tag) => `<span class="tag-pill">${tag}</span>`).join("")}
            </div>
            <div class="project-footer">
              <span style="color:var(--text-muted)">${ui.viewDetails}</span>
              <a class="project-link-inline" href="${proj.url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">
                <span>GitHub</span>
                ${ICONS.arrowUpRight}
              </a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    $$(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    // Render projects timeline mirror
    $("#projectsTimeline").innerHTML = data.projects
      .map(
        (proj) => `
        <li class="timeline-item">
          <h4 class="timeline-item-title">
            <a href="${proj.url}" target="_blank" rel="noopener noreferrer">${t(proj.title)}</a>
          </h4>
          <span class="timeline-period">${proj.year} · ${t(proj.badge)}</span>
          <p class="timeline-text">${t(proj.summary)}</p>
        </li>`
      )
      .join("");
  }

  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj) return;
    const ui = data.ui[currentLang].projects;

    $("#modalImage").src = proj.image;
    $("#modalImage").alt = t(proj.title);
    $("#modalBadge").textContent = t(proj.badge);
    $("#modalYear").textContent = proj.year;

    const meta = githubRepoMeta[proj.repo];
    const starsEl = $("#modalStars");
    if (meta && typeof meta.stars === "number") {
      starsEl.hidden = false;
      starsEl.textContent = `★ ${meta.stars} ${ui.starsLabel}`;
    } else {
      starsEl.hidden = true;
    }

    $("#modalTitle").textContent = t(proj.title);
    $("#modalSummary").textContent = t(proj.summary);
    $("#modalHighlightsLabel").textContent = ui.highlightsLabel;
    $("#modalHighlights").innerHTML = t(proj.highlights)
      .map((item) => `<li>${item}</li>`)
      .join("");
    $("#modalStackLabel").textContent = ui.stackLabel;
    $("#modalTags").innerHTML = proj.tags
      .map((tag) => `<span class="tag-pill">${tag}</span>`)
      .join("");
    $("#modalRepoLink").href = proj.url;
    $("#modalRepoLabel").textContent = ui.viewRepo;

    const modal = $("#projectModal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modalCloseBtn").focus();
  }

  function closeProjectModal() {
    const modal = $("#projectModal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderJourney() {
    const ui = data.ui[currentLang].journey;
    $("#journeyTitle").textContent = ui.title;
    $("#educationTitle").textContent = ui.educationTitle;
    $("#courseworkTitle").textContent = ui.courseworkTitle;
    $("#journeyNoteTitle").textContent = ui.noteTitle;
    $("#journeyNoteText").textContent = ui.noteText;

    $("#educationTimeline").innerHTML = data.journey.education
      .map(
        (item) => `
        <li class="timeline-item">
          <h4 class="timeline-item-title">${t(item.title)}</h4>
          <span class="timeline-period">${t(item.period)}</span>
          <p class="timeline-org">${t(item.org)}</p>
          <p class="timeline-text">${t(item.desc)}</p>
        </li>`
      )
      .join("");

    $("#milestonesTimeline").innerHTML = data.journey.milestones
      .map(
        (item) => `
        <li class="timeline-item">
          <h4 class="timeline-item-title">
            ${
              item.url
                ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${t(item.title)}</a>`
                : t(item.title)
            }
          </h4>
          <span class="timeline-period">${t(item.period)}</span>
          <p class="timeline-org">${t(item.org)}</p>
          <p class="timeline-text">${t(item.desc)}</p>
        </li>`
      )
      .join("");
  }

  function renderSkills() {
    const ui = data.ui[currentLang].skills;
    $("#skillsTitle").textContent = ui.title;
    $("#skillsSubtitle").textContent = ui.subtitle;

    $("#skillsContainer").innerHTML = data.skills
      .map(
        (group) => `
        <section class="skill-group spotlight-card">
          <div class="skill-group-header">
            <div class="icon-box" aria-hidden="true">${ICONS[group.icon] || ICONS.code}</div>
            <h3 class="skill-group-title">${t(group.category)}</h3>
          </div>
          <div class="skill-bars">
            ${group.items
              .map(
                (sk) => `
                <div class="skill-row">
                  <div class="skill-row-head">
                    <span class="skill-name"><span class="skill-dot"></span>${sk.name}</span>
                    <span class="skill-pct">${sk.level}%</span>
                  </div>
                  <div class="skill-track">
                    <div class="skill-fill" data-level="${sk.level}" style="--target-w:${sk.level}%"></div>
                  </div>
                </div>`
              )
              .join("")}
          </div>
        </section>`
      )
      .join("");

    if (currentPage === "skills") animateSkillBars();
  }

  function renderContact() {
    const ui = data.ui[currentLang].contact;
    $("#contactTitle").textContent = ui.title;
    $("#contactSubtitle").textContent = ui.subtitle;
    $("#directChannelsTitle").textContent = ui.directTitle;
    $("#formTitle").textContent = ui.formTitle;
    $("#msgName").placeholder = ui.namePlaceholder;
    $("#msgEmail").placeholder = ui.emailPlaceholder;
    $("#msgSubject").placeholder = ui.subjectPlaceholder;
    $("#msgBody").placeholder = ui.messagePlaceholder;
    $("#sendMailLabel").textContent = ui.sendMailBtn;
    $("#copyMsgLabel").textContent = ui.copyMsgBtn;
    $("#certHintTitle").textContent = ui.certHintTitle;
    $("#certHintText").textContent = ui.certHintText;

    $("#contactChannels").innerHTML = data.profile.socials
      .map(
        (s) => `
        <div class="channel-card spotlight-card">
          <div class="icon-box" aria-hidden="true">${ICONS[s.icon] || ICONS.mail}</div>
          <div class="channel-info">
            <p class="channel-name">${s.label}</p>
            <a class="channel-handle" href="${s.url}" ${
          s.id !== "email" ? 'target="_blank" rel="noopener noreferrer"' : ""
        }>${s.handle}</a>
          </div>
          <button type="button" class="channel-action" data-copy-value="${
            s.id === "email" ? s.handle : s.url
          }">${ui.copyBtn}</button>
        </div>`
      )
      .join("");

    $$("[data-copy-value]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copyValue, data.ui[currentLang].copied);
      });
    });
  }

  function renderAll() {
    const ui = data.ui[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "fa" ? "rtl" : "ltr";
    document.title = ui.pageTitle;
    localStorage.setItem(STORAGE_LANG, currentLang);

    renderSidebar();
    renderNav();
    renderAbout();
    renderProjects();
    renderJourney();
    renderSkills();
    renderContact();
    bindSpotlightCards();
  }

  function toPersianDigits(str) {
    return str.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  }

  // Subtle mouse spotlight on rim-lit cards (desktop pointer only)
  function bindSpotlightCards() {
    if (!window.matchMedia("(hover: hover)").matches) return;
    $$(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  // Optional non-blocking GitHub live enrichment (stars & public repo count)
  async function fetchGitHubStats() {
    try {
      const user = data.profile.githubUsername;
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=30`
      );
      if (!res.ok) return;
      const repos = await res.json();
      if (!Array.isArray(repos)) return;

      githubRepoMeta.__count = repos.length;
      repos.forEach((r) => {
        githubRepoMeta[r.name] = {
          stars: r.stargazers_count,
          updated: r.pushed_at,
        };
      });
      renderAbout();
      renderProjects();
      bindSpotlightCards();
    } catch {
      // Fail silently; static data remains displayed
    }
  }

  function buildMessageText() {
    const name = $("#msgName").value.trim();
    const email = $("#msgEmail").value.trim();
    const subject = $("#msgSubject").value.trim() || "Portfolio Inquiry";
    const body = $("#msgBody").value.trim();
    if (!name || !body) {
      showToast(data.ui[currentLang].contact.validationError);
      return null;
    }
    const lines = [
      `Name: ${name}`,
      email ? `Email: ${email}` : null,
      `Subject: ${subject}`,
      "",
      body,
    ].filter((v) => v !== null);
    return { subject, text: lines.join("\n") };
  }

  // Event bindings
  function initEvents() {
    $$("[data-nav-link]").forEach((btn) => {
      btn.addEventListener("click", () => switchPage(btn.dataset.navLink));
    });

    $("#langToggle").addEventListener("click", () => {
      currentLang = currentLang === "en" ? "fa" : "en";
      renderAll();
    });

    $("#themeToggle").addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    $("#infoMoreBtn").addEventListener("click", () => {
      const sidebar = $("#sidebar");
      const active = sidebar.classList.toggle("active");
      const label = active
        ? data.ui[currentLang].hideContacts
        : data.ui[currentLang].showContacts;
      $("#infoMoreBtn").setAttribute("aria-expanded", String(active));
      $("#infoMoreBtn").setAttribute("aria-label", label);
      $("#infoMoreLabel").textContent = label;
    });

    $("#copyEmailBtn").addEventListener("click", () => {
      copyText(data.profile.email, data.ui[currentLang].copied);
    });

    $("#modalCloseBtn").addEventListener("click", closeProjectModal);
    $("#projectModal").addEventListener("click", (e) => {
      if (e.target === $("#projectModal")) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });

    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const built = buildMessageText();
      if (!built) return;
      const mailto = `mailto:${data.profile.email}?subject=${encodeURIComponent(
        built.subject
      )}&body=${encodeURIComponent(built.text)}`;
      window.location.href = mailto;
    });

    $("#copyMsgBtn").addEventListener("click", () => {
      const built = buildMessageText();
      if (!built) return;
      copyText(built.text, data.ui[currentLang].contact.msgCopied);
    });

    window.addEventListener("hashchange", () => {
      const hash = location.hash.replace("#", "");
      if (hash) switchPage(hash, false);
    });
  }

  // Boot
  applyTheme(currentTheme);
  initEvents();
  renderAll();

  const initialHash = location.hash.replace("#", "");
  if (initialHash) switchPage(initialHash, false);

  fetchGitHubStats();
})();
