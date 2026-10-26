// LINGUA/OS · cross-course lesson marketplace
"use strict";

    let marketLevelFilter = "all";
    let marketSearchQuery = "";

    function marketCourseLanguage(code) {
      const pack = state.languagePacks?.[code] || {};
      const custom = (typeof loadCustomLanguages === "function" ? loadCustomLanguages() : []).find((item) => item.code === code);
      const explicit = String(pack.lang || custom?.lang || "").trim().toLowerCase();
      if (explicit) return explicit;
      const flagCode = String(pack.flagCode || custom?.flagCode || "").toUpperCase();
      const option = Array.isArray(FLAG_OPTIONS) ? FLAG_OPTIONS.find((item) => item.code === flagCode) : null;
      return String(option?.lang || code || "").toLowerCase();
    }

    function marketSourceLessons() {
      const items = [];
      Object.entries(state.languagePacks || {}).forEach(([code, pack]) => {
        (Array.isArray(pack?.lessons) ? pack.lessons : []).forEach((lesson) => {
          if (!lesson || lesson.catalog_visible === false) return;
          items.push({ lesson, language: String(pack.lang || code).toLowerCase(), courseCode: code });
        });
      });
      return items;
    }

    function marketLessonInCourse(item) {
      return state.lessons.some((lesson) => {
        // Catalog-only lessons also live in state.lessons, but they are not part
        // of the course until the user adds them from the catalog.
        if (lesson.catalog_only) return false;
        if (Number(lesson.market_source_id) === Number(item.lesson.id) && String(lesson.market_source_language || "") === item.language) return true;
        return String(lesson.slug || "") && String(lesson.slug) === String(item.lesson.slug || "");
      });
    }

    function marketCourseItem(item) {
      return state.lessons.find((lesson) => {
        if (lesson.catalog_only) return false;
        if (Number(lesson.market_source_id) === Number(item.lesson.id) && String(lesson.market_source_language || "") === item.language) return true;
        return String(lesson.slug || "") && String(lesson.slug) === String(item.lesson.slug || "");
      }) || null;
    }

    function marketCompatibleCourses(language) {
      return activeLanguageCodes().filter((code) => marketCourseLanguage(code) === language);
    }

    function marketFiltered(items) {
      const query = marketSearchQuery.trim().toLocaleLowerCase();
      return items.filter(({ lesson, language }) => {
        if (marketLevelFilter !== "all" && String(typeof lessonCefr === "function" ? lessonCefr(lesson) : (lesson.cefr || lesson.level || "")).toUpperCase() !== marketLevelFilter) return false;
        if (!query) return true;
        return [lesson.title, lesson.subtitle, lesson.description, ...(lesson.goals || []), languageLabel(language)]
          .join(" ").toLocaleLowerCase().includes(query);
      });
    }

    function marketCard(item) {
      const { lesson, language } = item;
      const target = currentLanguage();
      const targetLanguage = marketCourseLanguage(target);
      const inCourse = marketLessonInCourse(item);
      const courseItem = marketCourseItem(item);
      const compatible = marketCompatibleCourses(language);
      const canAdd = language === targetLanguage && !inCourse;
      const action = inCourse
        ? `<a class="btn btn-secondary" href="#lesson-${Number(courseItem?.id || lesson.id)}">${escapeHtml(t("market_open"))}</a>`
        : canAdd
          ? `<button class="btn btn-primary" type="button" data-market-add="${Number(lesson.id)}" data-market-language="${escapeHtml(language)}">${escapeHtml(t("market_add"))}</button>`
          : `<button class="btn btn-quiet" type="button" data-market-switch="${escapeHtml(compatible[0] || "")}"${compatible.length ? "" : " disabled"}>${escapeHtml(compatible.length ? t("market_switch_course") : t("market_wrong_language"))}</button>`;
      return `<article class="market-card" data-market-lesson="${Number(lesson.id)}">
        <div class="market-card-top">
          <span class="market-language">${renderFlag(language)} ${escapeHtml(languageLabel(language))}</span>
          <span class="level-badge">${escapeHtml(lesson.level || lesson.cefr || "B1")}</span>
        </div>
        <h2>${escapeHtml(lesson.title || "")}</h2>
        <p>${escapeHtml(lesson.subtitle || lesson.description || "")}</p>
        <ul class="market-goals">${(Array.isArray(lesson.goals) ? lesson.goals.slice(0, 3) : []).map((goal) => `<li>${escapeHtml(goal)}</li>`).join("")}</ul>
        <div class="market-card-foot">
          <span class="lesson-status ${inCourse ? "is-complete" : "is-new"}">${escapeHtml(inCourse ? t("market_in_course") : t("market_not_in_course"))}</span>
          ${action}
        </div>
      </article>`;
    }

    function renderMarket() {
      stopSpeech();
      state.view = "market";
      state.lesson = null;
      state.lessonId = null;
      state.story = null;
      state.storyId = null;
      state.backTarget = "#market";
      if (typeof setActiveAppSection === "function") setActiveAppSection("market");
      const items = marketSourceLessons();
      const cards = marketFiltered(items);
      const target = currentLanguage();
      app.innerHTML = `
        <section class="market-page" aria-labelledby="marketTitle">
          <div class="dashboard-topline">
            <button class="btn btn-quiet" type="button" data-section-link="course">${icon("arrow-left")} ${escapeHtml(t("market_back"))}</button>
            <span class="market-target">${escapeHtml(t("market_course"))}: <strong>${escapeHtml(languageLabel(target))}</strong></span>
          </div>
          <header class="market-hero">
            <span class="home-kicker">${escapeHtml(t("market_kicker"))}</span>
            <h1 id="marketTitle">${escapeHtml(t("market_title"))}</h1>
            <p>${escapeHtml(t("market_subtitle"))}</p>
            <nav class="market-types" aria-label="${escapeHtml(t("market_title"))}">
              <a class="market-type is-active" href="#market" aria-current="page">${escapeHtml(t("nav_lessons"))}</a>
              <a class="market-type" href="#stories">${escapeHtml(t("nav_stories"))}</a>
              <a class="market-type" href="#vocabulary">${escapeHtml(t("nav_vocabulary"))}</a>
            </nav>
          </header>
          <div class="lesson-catalog-controls market-controls">
            <label class="catalog-search"><span class="sr-only">${escapeHtml(t("catalog_search"))}</span><input type="search" data-market-search value="${escapeHtml(marketSearchQuery)}" placeholder="${escapeHtml(t("catalog_search"))}" autocomplete="off" /></label>
            <div class="catalog-levels" role="group" aria-label="${escapeHtml(t("level"))}">
              ${["all", "A1", "A2", "B1", "B2", "C1"].map((level) => `<button class="catalog-level${marketLevelFilter === level ? " is-active" : ""}" type="button" data-market-level="${level}" aria-pressed="${marketLevelFilter === level}">${level === "all" ? escapeHtml(t("catalog_all_levels")) : level}</button>`).join("")}
            </div>
            <span class="catalog-result-count" aria-live="polite">${cards.length} / ${items.length}</span>
          </div>
          <div class="market-grid">${cards.length ? cards.map(marketCard).join("") : `<div class="dashboard-empty"><strong>${escapeHtml(t("catalog_no_results"))}</strong><br><button class="btn btn-quiet" type="button" data-market-clear>${escapeHtml(t("catalog_clear"))}</button></div>`}</div>
        </section>`;
      topbarContext.textContent = "market / lessons";
      document.title = `LINGUA/OS — ${t("market_title")}`;
      backToLessons.hidden = false;
      backLabel.textContent = t("market_back");
      backToLessons.setAttribute("aria-label", t("market_back"));
      scrollToTopInstant();
    }

    function refreshMarketCards() {
      if (state.view !== "market") return;
      const host = document.querySelector(".market-grid");
      if (!host) return;
      const cards = marketFiltered(marketSourceLessons());
      host.innerHTML = cards.length ? cards.map(marketCard).join("") : `<div class="dashboard-empty"><strong>${escapeHtml(t("catalog_no_results"))}</strong><br><button class="btn btn-quiet" type="button" data-market-clear>${escapeHtml(t("catalog_clear"))}</button></div>`;
      const count = document.querySelector(".market-controls .catalog-result-count");
      if (count) count.textContent = `${cards.length} / ${marketSourceLessons().length}`;
      document.querySelectorAll("[data-market-level]").forEach((button) => {
        const active = button.dataset.marketLevel === marketLevelFilter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }

    function addMarketLessonToCourse(lessonId, language) {
      const source = marketSourceLessons().find((item) => Number(item.lesson.id) === Number(lessonId) && item.language === language);
      if (!source) return;
      if (marketCourseLanguage(currentLanguage()) !== language) {
        showToast(t("market_wrong_language"), "info");
        return;
      }
      if (marketLessonInCourse(source)) {
        showToast(t("market_already_added"), "info");
        return;
      }
      const nextId = state.lessons.reduce((max, lesson) => Math.max(max, Number(lesson.id) || 0), 0) + 1;
      const copy = JSON.parse(JSON.stringify(source.lesson));
      copy.id = nextId;
      copy.slug = `${copy.slug || "lesson"}-market-${nextId}`;
      copy.language = language;
      // A downloaded lesson is an ordinary lesson: it is no longer catalog-only,
      // so it shows up in the course and can be edited, hidden or deleted.
      delete copy.catalog_only;
      copy.catalog_visible = true;
      copy.market_source_id = Number(source.lesson.id);
      copy.market_source_language = language;
      copy.updated_at = new Date().toISOString();
      state.importedLessons.push(copy);
      writeJSON(importedLessonsKey(), state.importedLessons);
      state.lessons = mergeById(state.languagePack?.lessons || [], state.importedLessons);
      showToast(t("market_added"), "success");
      renderMarket();
    }

    document.addEventListener("click", (event) => {
      if (state.view !== "market") return;
      const add = event.target.closest("[data-market-add]");
      if (add) {
        event.preventDefault();
        addMarketLessonToCourse(add.dataset.marketAdd, add.dataset.marketLanguage || "");
        return;
      }
      const level = event.target.closest("[data-market-level]");
      if (level) {
        event.preventDefault();
        marketLevelFilter = level.dataset.marketLevel || "all";
        refreshMarketCards();
        return;
      }
      if (event.target.closest("[data-market-clear]")) {
        event.preventDefault();
        marketLevelFilter = "all";
        marketSearchQuery = "";
        const input = document.querySelector("[data-market-search]");
        if (input) input.value = "";
        refreshMarketCards();
        return;
      }
      const switchCourse = event.target.closest("[data-market-switch]");
      if (switchCourse && switchCourse.dataset.marketSwitch) {
        event.preventDefault();
        setLearningLanguage(switchCourse.dataset.marketSwitch, false);
        renderMarket();
        return;
      }
    });

    document.addEventListener("input", (event) => {
      if (!event.target.matches("[data-market-search]") || state.view !== "market") return;
      marketSearchQuery = event.target.value || "";
      refreshMarketCards();
    });
