// LINGUA/OS · constants, storage keys, themes, UI locales, translations
"use strict";

    const TYPE_META = {
      theory: { tag: "THEORY", label: "Теория" },
      reading_heavy: { tag: "READING", label: "Чтение" },
      dialogue: { tag: "DIALOGUE", label: "Диалог" },
      quiz: { tag: "QUIZ", label: "Тест" },
      practice_write: { tag: "PRACTICE", label: "Практика" }
    };
    /* ---------- persistent progress + settings ---------- */
    const UI_SETTINGS_KEY = "lingua_ui_settings";
    const PROFILE_KEY = "lingua_profile";
    const GEMINI_KEY_STORAGE = "lingua_gemini_key";
    const GEMINI_MODEL_STORAGE = "lingua_gemini_model";
    const AI_CHATS_STORAGE_PREFIX = "lingua_ai_chats_";
    const AI_CHAT_MAX_PER_COURSE = 30;
    const AI_CHAT_MAX_MESSAGES = 60;
    const AI_PROVIDER_STORAGE_PREFIX = "lingua_ai_provider_";
    const AI_PROVIDER_CONFIG_PREFIX = "lingua_ai_provider_config_";
    const AI_PROVIDER_PRIMARY_KEY = "lingua_ai_provider_primary";
    const AI_PROVIDER_BACKUP_KEY = "lingua_ai_provider_backup";
    const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta";
    const GEMINI_KEY_HEADER = "x-goog-api-key";
    const CUSTOM_LANGUAGES_KEY = "lingua_custom_languages";
    const SUPABASE_URL = (document.querySelector('meta[name="supabase-url"]')?.content || "")
      .trim()
      .replace(/\/rest\/v1\/?$/i, "")
      .replace(/\/+$/, "");
    const SUPABASE_ANON_KEY = (document.querySelector('meta[name="supabase-anon-key"]')?.content || "").trim();
    const CLOUD_TABLE = "user_data";
    const CLOUD_DATA_COLUMNS = ["data", "payload", "state", "content", "sync_data", "user_data"];
    const CLOUD_META_KEY = "lingua_cloud_last_sync";
    let LANGUAGE_CODES = ["en"];
    let LANGUAGE_META = {
      en: { label: "English", native: "English", flag: "EN", flagCode: "GB" },
      tr: { label: "Türkçe", native: "Türkçe", flag: "TR", flagCode: "TR" },
      da: { label: "Dansk", native: "Dansk", flag: "DA", flagCode: "DK" }
    };
    const BUILTIN_LANGUAGE_CODES = ["en"];
    const DELETED_KEY = "lingua_deleted";
    const HIDDEN_CONTENT_KEY = "lingua_hidden_content";
    const REVIEW_INTERVALS = [1, 2, 4, 7, 14];
    const FLAG_OPTIONS = [
      { code: "ES", lang: "es" }, { code: "FR", lang: "fr" }, { code: "DE", lang: "de" },
      { code: "IT", lang: "it" }, { code: "PT", lang: "pt" }, { code: "NL", lang: "nl" },
      { code: "JP", lang: "ja" }, { code: "KR", lang: "ko" }, { code: "CN", lang: "zh" },
      { code: "SA", lang: "ar" }, { code: "AE", lang: "ar" }, { code: "PL", lang: "pl" }, { code: "SE", lang: "sv" }, { code: "NO", lang: "no" },
      { code: "DK", lang: "da" }, { code: "FI", lang: "fi" }, { code: "IS", lang: "is" },
      { code: "IE", lang: "en" }, { code: "GB", lang: "en" }, { code: "US", lang: "en" },
      { code: "CA", lang: "en" }, { code: "MX", lang: "es" }, { code: "AR", lang: "es" },
      { code: "BR", lang: "pt" }, { code: "CL", lang: "es" }, { code: "CO", lang: "es" },
      { code: "PE", lang: "es" }, { code: "VE", lang: "es" }, { code: "UY", lang: "es" },
      { code: "PY", lang: "es" }, { code: "BO", lang: "es" }, { code: "EC", lang: "es" },
      { code: "CR", lang: "es" }, { code: "PA", lang: "es" }, { code: "DO", lang: "es" },
      { code: "GT", lang: "es" }, { code: "HN", lang: "es" }, { code: "SV", lang: "es" },
      { code: "NI", lang: "es" }, { code: "CU", lang: "es" }, { code: "PR", lang: "es" },
      { code: "RU", lang: "ru" }, { code: "UA", lang: "uk" }, { code: "BY", lang: "be" },
      { code: "KZ", lang: "kk" }, { code: "GE", lang: "ka" }, { code: "AM", lang: "hy" },
      { code: "AZ", lang: "az" }, { code: "TR", lang: "tr" }, { code: "IR", lang: "fa" },
      { code: "IL", lang: "he" }, { code: "IN", lang: "hi" }, { code: "PK", lang: "ur" },
      { code: "BD", lang: "bn" }, { code: "LK", lang: "si" }, { code: "NP", lang: "ne" },
      { code: "TH", lang: "th" }, { code: "VN", lang: "vi" }, { code: "ID", lang: "id" },
      { code: "MY", lang: "ms" }, { code: "PH", lang: "tl" }, { code: "SG", lang: "en" },
      { code: "AU", lang: "en" }, { code: "NZ", lang: "en" }, { code: "ZA", lang: "en" },
      { code: "EG", lang: "ar" }, { code: "MA", lang: "ar" }, { code: "DZ", lang: "ar" },
      { code: "TN", lang: "ar" }, { code: "KE", lang: "sw" }, { code: "NG", lang: "en" },
      { code: "GH", lang: "en" }, { code: "SN", lang: "fr" }, { code: "CI", lang: "fr" },
      { code: "CM", lang: "fr" }, { code: "TZ", lang: "sw" }, { code: "UG", lang: "en" },
      { code: "RO", lang: "ro" }, { code: "BG", lang: "bg" }, { code: "GR", lang: "el" },
      { code: "HR", lang: "hr" }, { code: "RS", lang: "sr" }, { code: "SI", lang: "sl" },
      { code: "SK", lang: "sk" }, { code: "CZ", lang: "cs" }, { code: "HU", lang: "hu" },
      { code: "AT", lang: "de" }, { code: "CH", lang: "de" }, { code: "BE", lang: "nl" },
      { code: "LU", lang: "fr" }, { code: "LT", lang: "lt" }, { code: "LV", lang: "lv" },
      { code: "EE", lang: "et" }, { code: "MD", lang: "ro" }, { code: "AL", lang: "sq" },
      { code: "MK", lang: "mk" }, { code: "BA", lang: "bs" }, { code: "ME", lang: "sr" }
    ];
    const SPEECH_LANGUAGE_BCP47 = {
      en: "en-US", tr: "tr-TR", da: "da-DK", es: "es-ES", fr: "fr-FR", de: "de-DE",
      it: "it-IT", pt: "pt-PT", nl: "nl-NL", ja: "ja-JP", ko: "ko-KR", zh: "zh-CN",
      ar: "ar-SA", pl: "pl-PL", sv: "sv-SE", no: "nb-NO", fi: "fi-FI", is: "is-IS",
      ru: "ru-RU", uk: "uk-UA", be: "be-BY", kk: "kk-KZ", ka: "ka-GE", hy: "hy-AM",
      az: "az-AZ", fa: "fa-IR", he: "he-IL", hi: "hi-IN", ur: "ur-PK", bn: "bn-BD",
      si: "si-LK", ne: "ne-NP", th: "th-TH", vi: "vi-VN", id: "id-ID", ms: "ms-MY",
      tl: "fil-PH", sw: "sw-KE", ro: "ro-RO", bg: "bg-BG", el: "el-GR", hr: "hr-HR",
      sr: "sr-RS", sl: "sl-SI", sk: "sk-SK", cs: "cs-CZ", hu: "hu-HU", lt: "lt-LT",
      lv: "lv-LV", et: "et-EE", sq: "sq-AL", mk: "mk-MK", bs: "bs-BA"
    };
    const SPEECH_LANGUAGE_ALIASES = { no: ["nb", "no"], tl: ["fil", "tl"] };
    const SPEECH_RATE_KEY = "lingua_speech_rate";
    const SPEECH_VOICE_KEY = "lingua_speech_voice";
    const ESTIMATED_MINUTES_PER_BLOCK = 4;
    const ESTIMATED_WORDS_PER_MINUTE = 180;
    const SYNC_DEVICE_LOCAL_KEYS = new Set([SPEECH_RATE_KEY, SPEECH_VOICE_KEY]);
    const SPEECH_COUNTRY_LANGUAGES = Object.fromEntries(
      FLAG_OPTIONS.map((option) => [option.code, option.lang])
    );
    const THEMES = {
      light: { label: "Light" },
      dark: { label: "Dark" }
    };
    const ACCENTS = {
      blue: { label: "Blue" },
      emerald: { label: "Emerald" }
    };
    const THEME_IDS = Object.keys(THEMES);
    const UI_LANGUAGES = {
      en: { label: "English" },
      da: { label: "Dansk" },
      tr: { label: "Türkçe" },
      ru: { label: "Русский" }
    };
    const UI_TRANSLATIONS = {
      ru: {
        nav_course: "Уроки", nav_stories: "Истории", nav_vocabulary: "Словарь",
        login: "Войти", settings: "Настройки", close: "Закрыть",
        sync_local: "Локальный режим", sync_saving: "Сохранение...", sync_synced: "Синхронизировано",
        language: "Язык", new_course: "Новый курс", create_course: "Создать курс",
        course_name: "Название языка", course_name_placeholder: "Например, Español / Испанский",
        choose_flag: "Флаг курса", create: "Создать", cancel: "Отмена", course_created: "Курс создан",
        language_title: "Язык обучения", language_lead: "Каждый язык хранит собственные уроки, истории, словарь и прогресс в изолированном пространстве.",
        language_note: "Новый курс начинается с пустых массивов. Наполни его через Import JSON — данные сохранятся локально и в облаке.",
        settings_title: "Настройки", text_size: "Размер текста", standard: "Стандартный", standard_hint: "как сейчас",
        large: "Крупный", large_hint: "+15% для чтения", theme: "Тема оформления", app_language: "Язык интерфейса",
        ui_locale: "UI LOCALE", learning_language: "Язык обучения", active: "активных",
        reset_progress: "Сброс прогресса", reset_desc: "Удалит прогресс: открытые слова, ответы тестов и сохранённые письма. Импортированные материалы, словарь и настройки останутся.",
        reset_confirm: "Удалить весь прогресс?", yes_reset: "Да, сбросить", footnote: "LINGUA/OS · данные остаются в этом браузере · без трекинга",
        import_title: "Импорт JSON", import_lead: "Вставь JSON-код от ИИ или из резервной копии. Новые слова, уроки и истории добавятся в текущий язык.",
        simple_template: "📋 Простой шаблон", master_template: "⚡ Продвинутый шаблон (Master Spec)",
        import_button: "Импортировать", import_note: "Поддерживается чистый JSON или код в markdown-блоке.", copied: "Скопировано",
        dashboard_title_1: "Твой прогресс.", dashboard_title_2: "Без иллюзий.",
        dashboard_subtitle: "Модули, глубокие тексты, свободное чтение и словарь языка {lang}. Выбирай направление и смотри, как растёт реальный прогресс.",
        dashboard_subtitle_empty: "Пространство {lang} пока пустое. Загрузи уроки, истории и словарь через Import JSON — всё сохранится отдельно от других языков.",
        start_first: "Начать первый урок", continue_learning: "Продолжить обучение", free_reading: "Свободное чтение", import_json: "Импортировать JSON",
        words_learned: "выученных слов", quizzes_passed: "пройденных тестов", course_complete: "курс завершён",
        modules: "Учебные модули", course_status: "Статус курса", ready: "Готов, когда ты готов", in_progress: "В процессе", complete: "Курс завершён",
        started: "начато", total: "всего", no_lessons_title: "В языке {lang} пока нет уроков.", no_lessons_body: "Импортируй JSON, чтобы наполнить пространство.",
        stories_title_1: "Читай.", stories_title_2: "Без словаря в руке.", stories_subtitle: "Короткие истории с интерактивным глоссарием. Нажми на подчёркнутое слово — перевод появится снизу.",
        stories_section: "Библиотека историй", stories_empty_title: "В языке {lang} пока нет историй.", stories_empty_body: "Импортируй JSON, чтобы добавить рассказы.",
        read: "Читать", read_time: "мин", level: "уровень",
        vocab_title_1: "Словарь.", vocab_title_2: "Который растёт с тобой.", vocab_subtitle: "Лексика языка {lang} с контекстом, тегами и избранным.",
        vocab_section: "Словарь", search_placeholder: "Найти слово, перевод или тег…", words: "слов", starred: "в избранном", tags: "тегов",
        empty_vocab: "Словарь языка {lang} пуст. Импортируй JSON или добавь слово.", download_vocab: "Скачать словарь", import: "Импорт", export: "Экспорт",
        lesson_start: "Начать урок", lesson_practice: "К практике", lesson_import: "Импортировать JSON", blocks: "блоков", minutes: "минут", words_to_write: "слов в письме",
        lesson_map: "Карта урока", depth: "Глубина урока", beginning: "Только начало", deeper: "Глубже", final_stretch: "Финишная прямая", opened_words: "Открыто слов",
        local_note: "Письмо и прогресс остаются в этом браузере.",
        profile_title: "Профиль", guest: "Гость", local_profile: "ЛОКАЛЬНЫЙ ПРОФИЛЬ", google_account: "GOOGLE АККАУНТ",
        sync: "Синхронизация", local_only: "Только локально", cloud_synced: "Облако синхронизировано", sign_out: "Выйти из профиля",
        google_note: "Google-вход опционален. Он сохраняет имя и фото для будущей синхронизации, но не требуется для учёбы.",
        gemini_title: "Google Gemini (необязательно)", gemini_hint: "Ключ хранится только в этом браузере и не отправляется в облако.",
        gemini_placeholder: "Вставь Gemini API Key", show: "Показать ключ", hide: "Скрыть ключ", check_key: "Проверить ключ",
        connected: "Подключен", error: "Ошибка", missing: "Ключ не указан", saved: "Ключ сохранён",
        theme_glass_hint: "По умолчанию · cyan / emerald", theme_cyber_hint: "fuchsia / violet glow", theme_hacker_hint: "консоль · #00ff66", theme_nordic_hint: "тихий slate для чтения", active_language: "Активный язык", autodetect: "автодетект включён", all: "Все", favorites: "Избранное",
        filter_active: "Активные", filter_archived: "Архив", filter_all: "Все",
        hide_course: "Скрыть", show_course: "Показать", delete_course: "Удалить курс", delete_word: "Удалить слово",
        flag_search: "Найти язык или страну…", no_flag_results: "Ничего не найдено",
        custom_flag: "Свой значок", custom_flag_placeholder: "Emoji или 2–3 буквы", use_icon: "Использовать",
        custom_flag_hint: "Например: 🇪🇸, ES или ESP", flag_custom_invalid: "Введи emoji или 2–3 буквы",
        builtin_archive_only: "Встроенный курс можно скрыть, но не удалить",
        delete_course_message: "Курс «{name}» будет удалён вместе с уроками, историями, словами и прогрессом. Это действие нельзя отменить.",
        delete_word_message: "Слово «{name}» будет удалено из этого курса и из облака.",
        delete_title: "Удалить безвозвратно?", delete_confirm: "Удалить",
        course_archived: "Курс скрыт", course_unarchived: "Курс возвращён", course_deleted: "Курс удалён", word_deleted: "Слово удалено",
        no_active_courses: "Нет активных курсов", no_active_hint: "Все курсы скрыты. Создайте новый или верните курс из архива.",
        create_first_course: "Создать первый курс", delete_word_hint: "Слово исчезнет из словаря и облака.",
        in_context: "в контексте", back_lessons: "Уроки",
        footer_note: "Deliberate practice · local-first · no tracking"
      },
      en: {
        nav_course: "Lessons", nav_stories: "Stories", nav_vocabulary: "Vocabulary",
        login: "Sign in", settings: "Settings", close: "Close",
        sync_local: "Local mode", sync_saving: "Saving...", sync_synced: "Synced",
        language: "Language", new_course: "New course", create_course: "Create course",
        course_name: "Language name", course_name_placeholder: "For example, Español / Spanish",
        choose_flag: "Course flag", create: "Create", cancel: "Cancel", course_created: "Course created",
        language_title: "Learning language", language_lead: "Every language keeps its own lessons, stories, vocabulary and progress in an isolated space.",
        language_note: "A new course starts with empty arrays. Fill it via Import JSON — data stays local and in the cloud.",
        settings_title: "Settings", text_size: "Text size", standard: "Standard", standard_hint: "current size",
        large: "Large", large_hint: "+15% for reading", theme: "Theme", app_language: "App language",
        ui_locale: "UI LOCALE", learning_language: "Learning language", active: "active",
        reset_progress: "Reset progress", reset_desc: "Removes progress: discovered words, quiz answers and saved writing. Imported content, vocabulary and settings stay.",
        reset_confirm: "Delete all progress?", yes_reset: "Yes, reset", footnote: "LINGUA/OS · data stays in this browser · no tracking",
        import_title: "Import JSON", import_lead: "Paste JSON from AI or a backup. New words, lessons and stories are added to the active language.",
        simple_template: "📋 Simple template", master_template: "⚡ Advanced template (Master Spec)",
        import_button: "Import", import_note: "Plain JSON or a markdown code block is supported.", copied: "Copied",
        dashboard_title_1: "Your progress.", dashboard_title_2: "No illusions.",
        dashboard_subtitle: "Modules, deep texts, free reading and {lang} vocabulary. Pick a direction and watch real progress grow.",
        dashboard_subtitle_empty: "{lang} is empty. Load lessons, stories and vocabulary via Import JSON — everything stays isolated per language.",
        start_first: "Start first lesson", continue_learning: "Continue learning", free_reading: "Free reading", import_json: "Import JSON",
        words_learned: "words learned", quizzes_passed: "quizzes passed", course_complete: "course complete",
        modules: "Learning modules", course_status: "Course status", ready: "Ready when you are", in_progress: "In progress", complete: "Course complete",
        started: "started", total: "total", no_lessons_title: "No lessons in {lang} yet.", no_lessons_body: "Import JSON to fill this space.",
        stories_title_1: "Read.", stories_title_2: "No dictionary in hand.", stories_subtitle: "Short stories with an interactive glossary. Tap an underlined word to see the translation.",
        stories_section: "Story library", stories_empty_title: "No stories in {lang} yet.", stories_empty_body: "Import JSON to add stories.",
        read: "Read", read_time: "min", level: "level",
        vocab_title_1: "Vocabulary.", vocab_title_2: "That grows with you.", vocab_subtitle: "{lang} vocabulary with context, tags and favorites.",
        vocab_section: "Vocabulary", search_placeholder: "Find a word, translation or tag…", words: "words", starred: "starred", tags: "tags",
        empty_vocab: "The {lang} vocabulary is empty. Import JSON or add a word.", download_vocab: "Download vocabulary", import: "Import", export: "Export",
        lesson_start: "Start lesson", lesson_practice: "To practice", lesson_import: "Import JSON", blocks: "blocks", minutes: "minutes", words_to_write: "words in writing",
        lesson_map: "Lesson map", depth: "Lesson depth", beginning: "Just starting", deeper: "Deeper", final_stretch: "Final stretch", opened_words: "Words found",
        local_note: "Writing and progress stay in this browser.",
        profile_title: "Profile", guest: "Guest", local_profile: "LOCAL PROFILE", google_account: "GOOGLE ACCOUNT",
        sync: "Sync", local_only: "Local only", cloud_synced: "Cloud synced", sign_out: "Sign out",
        google_note: "Google sign-in is optional. It saves your name and photo for future sync, but is not required for learning.",
        gemini_title: "Google Gemini (valgfrit)", gemini_hint: "The key is stored only in this browser and is never sent to the cloud.",
        gemini_placeholder: "Paste Gemini API Key", show: "Show key", hide: "Hide key", check_key: "Check key",
        connected: "Connected", error: "Error", missing: "Key is missing", saved: "Key saved",
        theme_glass_hint: "Default · cyan / emerald", theme_cyber_hint: "fuchsia / violet glow", theme_hacker_hint: "console · #00ff66", theme_nordic_hint: "quiet slate for reading", active_language: "Active language", autodetect: "autodetect on", all: "All", favorites: "Favorites",
        filter_active: "Active", filter_archived: "Archive", filter_all: "All",
        hide_course: "Hide", show_course: "Show", delete_course: "Delete course", delete_word: "Delete word",
        flag_search: "Search language or country…", no_flag_results: "Nothing found",
        custom_flag: "Custom icon", custom_flag_placeholder: "Emoji or 2–3 letters", use_icon: "Use",
        custom_flag_hint: "For example: 🇪🇸, ES or ESP", flag_custom_invalid: "Enter an emoji or 2–3 letters",
        builtin_archive_only: "Built-in course can be archived, not deleted",
        delete_course_message: "“{name}” will be deleted with its lessons, stories, words and progress. This cannot be undone.",
        delete_word_message: "“{name}” will be deleted from this course and the cloud.",
        delete_title: "Delete permanently?", delete_confirm: "Delete",
        course_archived: "Course hidden", course_unarchived: "Course restored", course_deleted: "Course deleted", word_deleted: "Word deleted",
        no_active_courses: "No active courses", no_active_hint: "All courses are hidden. Create a new one or restore a course from the archive.",
        create_first_course: "Create first course", delete_word_hint: "The word will disappear from the vault and cloud.",
        in_context: "in context", back_lessons: "Lessons",
        footer_note: "Deliberate practice · local-first · no tracking"
      },
      da: {
        nav_course: "Lektioner", nav_stories: "Historier", nav_vocabulary: "Ordforråd",
        login: "Log ind", settings: "Indstillinger", close: "Luk",
        sync_local: "Lokal tilstand", sync_saving: "Gemmer...", sync_synced: "Synkroniseret",
        language: "Sprog", new_course: "Nyt kursus", create_course: "Opret kursus",
        course_name: "Sprognavn", course_name_placeholder: "For eksempel Español / Spansk",
        choose_flag: "Kursusflag", create: "Opret", cancel: "Annuller", course_created: "Kursus oprettet",
        language_title: "Læringssprog", language_lead: "Hvert sprog har egne lektioner, historier, ordforråd og fremskridt i et isoleret rum.",
        language_note: "Et nyt kursus starter med tomme arrays. Udfyld det via Import JSON — data gemmes lokalt og i skyen.",
        settings_title: "Indstillinger", text_size: "Tekststørrelse", standard: "Standard", standard_hint: "nuværende størrelse",
        large: "Stor", large_hint: "+15% til læsning", theme: "Tema", app_language: "App-sprog",
        ui_locale: "UI LOCALE", learning_language: "Læringssprog", active: "aktive",
        reset_progress: "Nulstil fremskridt", reset_desc: "Fjerner fremskridt: fundne ord, testsvar og gemt skrivning. Importeret indhold, ordforråd og indstillinger bevares.",
        reset_confirm: "Slet alle fremskridt?", yes_reset: "Ja, nulstil", footnote: "LINGUA/OS · data bliver i denne browser · ingen sporing",
        import_title: "Importér JSON", import_lead: "Indsæt JSON fra AI eller en backup. Nye ord, lektioner og historier føjes til det aktive sprog.",
        simple_template: "📋 Simpel skabelon", master_template: "⚡ Avanceret skabelon (Master Spec)",
        import_button: "Importér", import_note: "Ren JSON eller markdown-kodeblok understøttes.", copied: "Kopieret",
        dashboard_title_1: "Din fremgang.", dashboard_title_2: "Uden illusioner.",
        dashboard_subtitle: "Moduler, dybe tekster, fri læsning og ordforråd på {lang}. Vælg en retning og se ægte fremgang.",
        dashboard_subtitle_empty: "{lang} er tomt. Indlæs lektioner, historier og ordforråd via Import JSON — alt holdes adskilt per sprog.",
        start_first: "Start første lektion", continue_learning: "Fortsæt læring", free_reading: "Fri læsning", import_json: "Importér JSON",
        words_learned: "lærte ord", quizzes_passed: "gennemførte tests", course_complete: "kursus gennemført",
        modules: "Lektionsmoduler", course_status: "Kursusstatus", ready: "Klar når du er", in_progress: "I gang", complete: "Kursus gennemført",
        started: "startet", total: "i alt", no_lessons_title: "Ingen lektioner i {lang} endnu.", no_lessons_body: "Importér JSON for at fylde rummet.",
        stories_title_1: "Læs.", stories_title_2: "Uden ordbog i hånden.", stories_subtitle: "Korte historier med interaktiv ordliste. Tryk på et understreget ord for at se oversættelsen.",
        stories_section: "Historiebibliotek", stories_empty_title: "Ingen historier i {lang} endnu.", stories_empty_body: "Importér JSON for at tilføje historier.",
        read: "Læs", read_time: "min", level: "niveau",
        vocab_title_1: "Ordforråd.", vocab_title_2: "Som vokser med dig.", vocab_subtitle: "Ordforråd på {lang} med kontekst, tags og favoritter.",
        vocab_section: "Ordforråd", search_placeholder: "Find et ord, en oversættelse eller et tag…", words: "ord", starred: "favoritter", tags: "tags",
        empty_vocab: "Ordforrådet på {lang} er tomt. Importér JSON eller tilføj et ord.", download_vocab: "Download ordforråd", import: "Import", export: "Eksport",
        lesson_start: "Start lektion", lesson_practice: "Til øvelse", lesson_import: "Importér JSON", blocks: "blokke", minutes: "minutter", words_to_write: "ord i skrivning",
        lesson_map: "Lektionskort", depth: "Lektionsdybde", beginning: "Lige begyndt", deeper: "Dybden", final_stretch: "Sidste del", opened_words: "Fundne ord",
        local_note: "Skrivning og fremskridt bliver i denne browser.",
        profile_title: "Profil", guest: "Gæst", local_profile: "LOKAL PROFIL", google_account: "GOOGLE-KONTO",
        sync: "Synkronisering", local_only: "Kun lokalt", cloud_synced: "Sky synkroniseret", sign_out: "Log ud",
        google_note: "Google-login er valgfrit. Det gemmer navn og foto til fremtidig synkronisering, men kræves ikke.",
        gemini_title: "Google Gemini (isteğe bağlı)", gemini_hint: "Nøglen gemmes kun i denne browser og sendes aldrig til skyen.",
        gemini_placeholder: "Indsæt Gemini API Key", show: "Vis nøgle", hide: "Skjul nøgle", check_key: "Tjek nøgle",
        connected: "Forbundet", error: "Fejl", missing: "Nøgle mangler", saved: "Nøgle gemt",
        theme_glass_hint: "Standard · cyan / emerald", theme_cyber_hint: "fuchsia / violet glød", theme_hacker_hint: "konsol · #00ff66", theme_nordic_hint: "rolig skifer til læsning", active_language: "Aktivt sprog", autodetect: "auto-registrering", all: "Alle", favorites: "Favoritter",
        filter_active: "Aktive", filter_archived: "Arkiv", filter_all: "Alle",
        hide_course: "Skjul", show_course: "Vis", delete_course: "Slet kursus", delete_word: "Slet ord",
        flag_search: "Find sprog eller land…", no_flag_results: "Intet fundet",
        custom_flag: "Eget ikon", custom_flag_placeholder: "Emoji eller 2–3 bogstaver", use_icon: "Brug",
        custom_flag_hint: "For eksempel: 🇪🇸, ES eller ESP", flag_custom_invalid: "Indtast en emoji eller 2–3 bogstaver",
        builtin_archive_only: "Indbyggede kurser kan skjules, men ikke slettes",
        delete_course_message: "“{name}” slettes med lektioner, historier, ord og fremskridt. Dette kan ikke fortrydes.",
        delete_word_message: "“{name}” slettes fra dette kursus og skyen.",
        delete_title: "Slet permanent?", delete_confirm: "Slet",
        course_archived: "Kursus skjult", course_unarchived: "Kursus gendannet", course_deleted: "Kursus slettet", word_deleted: "Ord slettet",
        no_active_courses: "Ingen aktive kurser", no_active_hint: "Alle kurser er skjult. Opret et nyt eller gendan et fra arkivet.",
        create_first_course: "Opret første kursus", delete_word_hint: "Ordet forsvinder fra samlingen og skyen.",
        in_context: "i kontekst", back_lessons: "Lektioner",
        footer_note: "Deliberate practice · local-first · no tracking"
      },
      tr: {
        nav_course: "Dersler", nav_stories: "Hikâyeler", nav_vocabulary: "Kelime Dağarcığı",
        login: "Giriş yap", settings: "Ayarlar", close: "Kapat",
        sync_local: "Yerel mod", sync_saving: "Kaydediliyor...", sync_synced: "Senkronize",
        language: "Dil", new_course: "Yeni kurs", create_course: "Kurs oluştur",
        course_name: "Dil adı", course_name_placeholder: "Örnek: Español / İspanyolca",
        choose_flag: "Kurs bayrağı", create: "Oluştur", cancel: "İptal", course_created: "Kurs oluşturuldu",
        language_title: "Öğrenme dili", language_lead: "Her dil kendi derslerini, hikâyelerini, kelimelerini ve ilerlemesini ayrı bir alanda tutar.",
        language_note: "Yeni kurs boş dizilerle başlar. Import JSON ile doldur — veriler yerelde ve bulutta saklanır.",
        settings_title: "Ayarlar", text_size: "Metin boyutu", standard: "Standart", standard_hint: "mevcut boyut",
        large: "Büyük", large_hint: "okuma için +15%", theme: "Tema", app_language: "Arayüz dili",
        ui_locale: "UI LOCALE", learning_language: "Öğrenme dili", active: "aktif",
        reset_progress: "İlerlemeyi sıfırla", reset_desc: "İlerlemeyi siler: bulunan kelimeler, test cevapları ve kayıtlı yazılar. İçe aktarılanlar, kelimeler ve ayarlar kalır.",
        reset_confirm: "Tüm ilerleme silinsin mi?", yes_reset: "Evet, sıfırla", footnote: "LINGUA/OS · veriler bu tarayıcıda kalır · takip yok",
        import_title: "JSON içe aktar", import_lead: "AI veya yedekten JSON yapıştır. Yeni kelimeler, dersler ve hikâyeler aktif dile eklenir.",
        simple_template: "📋 Basit şablon", master_template: "⚡ Gelişmiş şablon (Master Spec)",
        import_button: "İçe aktar", import_note: "Düz JSON veya markdown kod bloğu desteklenir.", copied: "Kopyalandı",
        dashboard_title_1: "İlerlemen.", dashboard_title_2: "Yanılsama yok.",
        dashboard_subtitle: "Modüller, derin metinler, serbest okuma ve {lang} kelime dağarcığı. Bir yön seç ve gerçek ilerlemeyi gör.",
        dashboard_subtitle_empty: "{lang} henüz boş. Dersleri, hikâyeleri ve kelimeleri Import JSON ile yükle — her dil ayrı kalır.",
        start_first: "İlk derse başla", continue_learning: "Öğrenmeye devam et", free_reading: "Serbest okuma", import_json: "JSON içe aktar",
        words_learned: "öğrenilen kelime", quizzes_passed: "tamamlanan test", course_complete: "kurs tamamlandı",
        modules: "Ders modülleri", course_status: "Kurs durumu", ready: "Hazır olduğunda", in_progress: "Devam ediyor", complete: "Kurs tamamlandı",
        started: "başlandı", total: "toplam", no_lessons_title: "{lang} dilinde henüz ders yok.", no_lessons_body: "Alanı doldurmak için JSON içe aktar.",
        stories_title_1: "Oku.", stories_title_2: "Elinde sözlük olmadan.", stories_subtitle: "Etkileşimli sözlüklü kısa hikâyeler. Altı çizili bir kelimeye dokun, çeviri altta görünsün.",
        stories_section: "Hikâye kütüphanesi", stories_empty_title: "{lang} dilinde henüz hikâye yok.", stories_empty_body: "Hikâye eklemek için JSON içe aktar.",
        read: "Oku", read_time: "dk", level: "seviye",
        vocab_title_1: "Kelime dağarcığı.", vocab_title_2: "Seninle büyüyen.", vocab_subtitle: "{lang} kelimeleri; bağlam, etiketler ve favorilerle.",
        vocab_section: "Kelime dağarcığı", search_placeholder: "Kelime, çeviri veya etiket ara…", words: "kelime", starred: "favori", tags: "etiket",
        empty_vocab: "{lang} kelime dağarcığı boş. JSON içe aktar veya kelime ekle.", download_vocab: "Kelime dağarcığını indir", import: "İçe aktar", export: "Dışa aktar",
        lesson_start: "Derse başla", lesson_practice: "Alıştırmaya geç", lesson_import: "JSON içe aktar", blocks: "blok", minutes: "dakika", words_to_write: "yazıda kelime",
        lesson_map: "Ders haritası", depth: "Ders derinliği", beginning: "Yeni başladı", deeper: "Daha derin", final_stretch: "Son düzlük", opened_words: "Bulunan kelimeler",
        local_note: "Yazı ve ilerleme bu tarayıcıda kalır.",
        profile_title: "Profil", guest: "Misafir", local_profile: "YEREL PROFİL", google_account: "GOOGLE HESABI",
        sync: "Senkronizasyon", local_only: "Sadece yerel", cloud_synced: "Bulut senkronize", sign_out: "Çıkış yap",
        google_note: "Google girişi isteğe bağlıdır. Ad ve fotoğrafı gelecekteki senkronizasyon için saklar, öğrenmek için gerekli değildir.",
        gemini_title: "Google Gemini (optional)", gemini_hint: "Anahtar yalnızca bu tarayıcıda saklanır ve buluta gönderilmez.",
        gemini_placeholder: "Gemini API Key yapıştır", show: "Anahtarı göster", hide: "Anahtarı gizle", check_key: "Anahtarı kontrol et",
        connected: "Bağlı", error: "Hata", missing: "Anahtar yok", saved: "Anahtar kaydedildi",
        theme_glass_hint: "Varsayılan · cyan / emerald", theme_cyber_hint: "fuşya / mor parıltı", theme_hacker_hint: "konsol · #00ff66", theme_nordic_hint: "okuma için sakin slate", active_language: "Aktif dil", autodetect: "otomatik algılama açık", all: "Tümü", favorites: "Favoriler",
        filter_active: "Aktif", filter_archived: "Arşiv", filter_all: "Tümü",
        hide_course: "Gizle", show_course: "Göster", delete_course: "Kursu sil", delete_word: "Kelimeyi sil",
        flag_search: "Dil veya ülke ara…", no_flag_results: "Sonuç yok",
        custom_flag: "Özel simge", custom_flag_placeholder: "Emoji veya 2–3 harf", use_icon: "Kullan",
        custom_flag_hint: "Örnek: 🇪🇸, ES veya ESP", flag_custom_invalid: "Bir emoji veya 2–3 harf gir",
        builtin_archive_only: "Yerleşik kurs arşivlenebilir, silinemez",
        delete_course_message: "“{name}” dersleri, hikâyeleri, kelimeleri ve ilerlemesiyle silinecek. Bu geri alınamaz.",
        delete_word_message: "“{name}” bu kurstan ve buluttan silinecek.",
        delete_title: "Kalıcı olarak silinsin mi?", delete_confirm: "Sil",
        course_archived: "Kurs gizlendi", course_unarchived: "Kurs geri yüklendi", course_deleted: "Kurs silindi", word_deleted: "Kelime silindi",
        no_active_courses: "Aktif kurs yok", no_active_hint: "Tüm kurslar gizli. Yeni bir kurs oluştur veya arşivden geri yükle.",
        create_first_course: "İlk kursu oluştur", delete_word_hint: "Kelime kasadan ve buluttan kaybolacak.",
        in_context: "bağlamda", back_lessons: "Dersler",
        footer_note: "Deliberate practice · local-first · no tracking"
      }
    };

    const ACCOUNT_UI_TRANSLATIONS = {
      ru: {
        auth_sign_in_tab: "Войти", auth_sign_up_tab: "Создать аккаунт",
        auth_email: "E-mail", auth_password: "Пароль", auth_sign_in: "Войти", auth_sign_up: "Создать аккаунт",
        auth_or: "или", auth_local_note: "Можно учиться без аккаунта. Вход нужен только для синхронизации.",
        auth_confirm_email: "Аккаунт создан. Подтверди почту по ссылке из письма, затем войди.",
        auth_success: "Вход выполнен.", auth_signed_in: "Вы вошли в аккаунт.",
        auth_signed_out: "Вы вышли из профиля. Локальные данные сохранены.",
        auth_error_invalid: "Неверный e-mail или пароль.",
        auth_error_confirm: "Почта не подтверждена. Проверь письмо и войди снова.",
        auth_error_exists: "Аккаунт с таким e-mail уже существует.",
        auth_error_weak: "Пароль слишком слабый: нужно минимум 6 символов.",
        auth_error_network: "Нет сети. Локальные данные сохранены.",
        auth_error_google: "Google-вход не удался. Проверь провайдера Google в Supabase.",
        auth_error_unavailable: "Сервер аккаунтов недоступен. Локальный режим работает.",
        auth_error_generic: "Не удалось выполнить вход. Попробуй ещё раз.",
        auth_error_email: "Введи корректный e-mail.", auth_error_password: "Введи пароль.",
        google_loading: "Загружаем Google Identity…", google_unavailable: "Google Identity недоступен офлайн.",
        google_client_missing: "Локальный профиль · Google не обязателен",
        google_ready: "Официальный Google Identity Services активирован.",
        profile_account: "Профиль", profile_settings_hint: "Никнейм и аватар хранятся в user_metadata Supabase.",
        profile_sync_hint: "Синхронизация привязана к твоему аккаунту.",
        profile_nickname: "Никнейм", profile_avatar_url: "URL аватара", profile_avatar_presets: "Быстрый аватар",
        profile_avatar_initials: "Инициалы", profile_avatar_emoji: "Иконка",
        profile_save: "Сохранить профиль", profile_saved: "Профиль сохранён.",
        profile_save_error: "Не удалось сохранить профиль.", profile_nickname_required: "Введи никнейм.", profile_password: "Пароль",
        profile_password_set: "Задать пароль", profile_password_change: "Новый пароль",
        profile_password_save: "Сохранить пароль", profile_password_saved: "Пароль сохранён.",
        profile_password_error: "Не удалось изменить пароль.",
        profile_password_not_set: "Пароль не задан: вход по e-mail недоступен.",
        profile_password_not_set_hint: "Задай пароль, чтобы входить по e-mail.",
        profile_disclaimer: "Пароль хранится только в Supabase Auth. Ключ Gemini остаётся локальным.",
        open_profile: "Открыть профиль", email_account: "E-MAIL АККАУНТ",
        cloud_not_ready: "Облако не готово",
        cloud_not_ready_hint: "Выполни SQL-миграцию, чтобы включить синхронизацию по user_id. Данные пока локальны.",
        auth_password_hint: "Минимум 6 символов", profile_sign_in_needed: "Сначала войди в аккаунт."
      },
      en: {
        auth_sign_in_tab: "Sign in", auth_sign_up_tab: "Create account",
        auth_email: "E-mail", auth_password: "Password", auth_sign_in: "Sign in", auth_sign_up: "Create account",
        auth_or: "or", auth_local_note: "You can learn without an account. Sign-in is only for sync.",
        auth_confirm_email: "Account created. Confirm your email from the message, then sign in.",
        auth_success: "Signed in.", auth_signed_in: "You are signed in.",
        auth_signed_out: "Signed out. Local data is saved.",
        auth_error_invalid: "Wrong e-mail or password.",
        auth_error_confirm: "Email is not confirmed. Check your inbox and sign in again.",
        auth_error_exists: "An account with this e-mail already exists.",
        auth_error_weak: "Password is too weak: use at least 6 characters.",
        auth_error_network: "No network. Local data is saved.",
        auth_error_google: "Google sign-in failed. Check the Google provider in Supabase.",
        auth_error_unavailable: "Account server is unavailable. Local mode still works.",
        auth_error_generic: "Sign-in failed. Try again.",
        auth_error_email: "Enter a valid e-mail.", auth_error_password: "Enter your password.",
        google_loading: "Loading Google Identity…", google_unavailable: "Google Identity is unavailable offline.",
        google_client_missing: "Local profile · Google is optional",
        google_ready: "Official Google Identity Services is active.",
        profile_account: "Profile", profile_settings_hint: "Nickname and avatar are stored in Supabase user_metadata.",
        profile_sync_hint: "Sync is tied to your account.",
        profile_nickname: "Nickname", profile_avatar_url: "Avatar URL", profile_avatar_presets: "Quick avatar",
        profile_avatar_initials: "Initials", profile_avatar_emoji: "Icon",
        profile_save: "Save profile", profile_saved: "Profile saved.",
        profile_save_error: "Could not save the profile.", profile_nickname_required: "Enter a nickname.", profile_password: "Password",
        profile_password_set: "Set password", profile_password_change: "New password",
        profile_password_save: "Save password", profile_password_saved: "Password saved.",
        profile_password_error: "Could not change the password.",
        profile_password_not_set: "No password: e-mail sign-in is unavailable.",
        profile_password_not_set_hint: "Set a password to sign in with e-mail.",
        profile_disclaimer: "Passwords live only in Supabase Auth. The Gemini key stays local.",
        open_profile: "Open profile", email_account: "E-MAIL ACCOUNT",
        cloud_not_ready: "Cloud not ready",
        cloud_not_ready_hint: "Run the SQL migration to enable user_id sync. Data stays local for now.",
        auth_password_hint: "At least 6 characters", profile_sign_in_needed: "Sign in first."
      },
      da: {
        auth_sign_in_tab: "Log ind", auth_sign_up_tab: "Opret konto",
        auth_email: "E-mail", auth_password: "Adgangskode", auth_sign_in: "Log ind", auth_sign_up: "Opret konto",
        auth_or: "eller", auth_local_note: "Du kan lære uden en konto. Login er kun til synkronisering.",
        auth_confirm_email: "Konto oprettet. Bekræft din e-mail via linket, og log derefter ind.",
        auth_success: "Logget ind.", auth_signed_in: "Du er logget ind.",
        auth_signed_out: "Du er logget ud. Lokale data er gemt.",
        auth_error_invalid: "Forkert e-mail eller adgangskode.",
        auth_error_confirm: "E-mailen er ikke bekræftet. Tjek indbakken og log ind igen.",
        auth_error_exists: "Der findes allerede en konto med denne e-mail.",
        auth_error_weak: "Adgangskoden er for svag: brug mindst 6 tegn.",
        auth_error_network: "Ingen netværk. Lokale data er gemt.",
        auth_error_google: "Google-login mislykkedes. Tjek Google-provideren i Supabase.",
        auth_error_unavailable: "Kontoserveren er utilgængelig. Lokal tilstand virker stadig.",
        auth_error_generic: "Login mislykkedes. Prøv igen.",
        auth_error_email: "Indtast en gyldig e-mail.", auth_error_password: "Indtast din adgangskode.",
        google_loading: "Indlæser Google Identity…", google_unavailable: "Google Identity er utilgængelig offline.",
        google_client_missing: "Lokal profil · Google er valgfrit",
        google_ready: "Officiel Google Identity Services er aktiv.",
        profile_account: "Profil", profile_settings_hint: "Kaldenavn og avatar gemmes i Supabase user_metadata.",
        profile_sync_hint: "Synkronisering er knyttet til din konto.",
        profile_nickname: "Kaldenavn", profile_avatar_url: "Avatar-URL", profile_avatar_presets: "Hurtig avatar",
        profile_avatar_initials: "Initialer", profile_avatar_emoji: "Ikon",
        profile_save: "Gem profil", profile_saved: "Profilen er gemt.",
        profile_save_error: "Profilen kunne ikke gemmes.", profile_nickname_required: "Indtast et kaldenavn.", profile_password: "Adgangskode",
        profile_password_set: "Angiv adgangskode", profile_password_change: "Ny adgangskode",
        profile_password_save: "Gem adgangskode", profile_password_saved: "Adgangskoden er gemt.",
        profile_password_error: "Adgangskoden kunne ikke ændres.",
        profile_password_not_set: "Ingen adgangskode: e-mail-login er utilgængeligt.",
        profile_password_not_set_hint: "Angiv en adgangskode for at logge ind med e-mail.",
        profile_disclaimer: "Adgangskoder findes kun i Supabase Auth. Gemini-nøglen forbliver lokal.",
        open_profile: "Åbn profil", email_account: "E-MAILKONTO",
        cloud_not_ready: "Skyen er ikke klar",
        cloud_not_ready_hint: "Kør SQL-migreringen for at aktivere user_id-synkronisering. Data forbliver lokale indtil da.",
        auth_password_hint: "Mindst 6 tegn", profile_sign_in_needed: "Log ind først."
      },
      tr: {
        auth_sign_in_tab: "Giriş yap", auth_sign_up_tab: "Hesap oluştur",
        auth_email: "E-posta", auth_password: "Şifre", auth_sign_in: "Giriş yap", auth_sign_up: "Hesap oluştur",
        auth_or: "veya", auth_local_note: "Hesap olmadan da öğrenebilirsin. Giriş yalnızca senkronizasyon içindir.",
        auth_confirm_email: "Hesap oluşturuldu. E-postandaki bağlantıyla doğrula, sonra giriş yap.",
        auth_success: "Giriş yapıldı.", auth_signed_in: "Hesabına giriş yaptın.",
        auth_signed_out: "Çıkış yapıldı. Yerel veriler kaydedildi.",
        auth_error_invalid: "E-posta veya şifre yanlış.",
        auth_error_confirm: "E-posta doğrulanmadı. Gelen kutunu kontrol edip tekrar giriş yap.",
        auth_error_exists: "Bu e-postayla zaten bir hesap var.",
        auth_error_weak: "Şifre çok zayıf: en az 6 karakter kullan.",
        auth_error_network: "Ağ yok. Yerel veriler kaydedildi.",
        auth_error_google: "Google girişi başarısız. Supabase'de Google sağlayıcısını kontrol et.",
        auth_error_unavailable: "Hesap sunucusu kullanılamıyor. Yerel mod çalışmaya devam eder.",
        auth_error_generic: "Giriş yapılamadı. Tekrar dene.",
        auth_error_email: "Geçerli bir e-posta gir.", auth_error_password: "Şifreni gir.",
        google_loading: "Google Identity yükleniyor…", google_unavailable: "Google Identity çevrimdışı kullanılamıyor.",
        google_client_missing: "Yerel profil · Google isteğe bağlı",
        google_ready: "Resmî Google Identity Services etkin.",
        profile_account: "Profil", profile_settings_hint: "Takma ad ve avatar Supabase user_metadata içinde saklanır.",
        profile_sync_hint: "Senkronizasyon hesabına bağlıdır.",
        profile_nickname: "Takma ad", profile_avatar_url: "Avatar URL'si", profile_avatar_presets: "Hızlı avatar",
        profile_avatar_initials: "Baş harfler", profile_avatar_emoji: "Simge",
        profile_save: "Profili kaydet", profile_saved: "Profil kaydedildi.",
        profile_save_error: "Profil kaydedilemedi.", profile_nickname_required: "Bir takma ad gir.", profile_password: "Şifre",
        profile_password_set: "Şifre belirle", profile_password_change: "Yeni şifre",
        profile_password_save: "Şifreyi kaydet", profile_password_saved: "Şifre kaydedildi.",
        profile_password_error: "Şifre değiştirilemedi.",
        profile_password_not_set: "Şifre yok: e-posta ile giriş kullanılamaz.",
        profile_password_not_set_hint: "E-posta ile giriş için bir şifre belirle.",
        profile_disclaimer: "Şifreler yalnızca Supabase Auth'ta tutulur. Gemini anahtarı yerelde kalır.",
        open_profile: "Profili aç", email_account: "E-POSTA HESABI",
        cloud_not_ready: "Bulut hazır değil",
        cloud_not_ready_hint: "user_id senkronizasyonu için SQL geçişini çalıştır. Veriler şimdilik yerelde kalır.",
        auth_password_hint: "En az 6 karakter", profile_sign_in_needed: "Önce giriş yap."
      }
    };
    Object.entries(ACCOUNT_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const C1_UI_TRANSLATIONS = {
      ru: {
        course_panel_lessons: "Мои уроки", course_panel_tests: "Тесты",
        hide_item: "Спрятать", show_item: "Показать", delete_item: "Удалить",
        delete_lesson_title: "Удалить урок?", delete_lesson_message: "Урок «{name}» будет удалён из курса. Это действие нельзя отменить.",
        delete_story_title: "Удалить историю?", delete_story_message: "История «{name}» будет удалена. Это действие нельзя отменить.",
        lesson_hidden: "Урок скрыт", lesson_shown: "Урок снова виден", story_hidden: "История скрыта", story_shown: "История снова видна",
        lesson_deleted: "Урок удалён", story_deleted: "История удалена",
        hidden_show: "Показать скрытые ({n})", hidden_hide: "Скрыть скрытые",
        tests_title: "Тесты и экзамены", tests_empty: "Пройденных тестов пока нет.",
        tests_empty_hint: "Пройди квиз в уроке, чтобы увидеть результат и работу над ошибками.",
        tests_quiz: "Квиз", tests_attempted: "Попыток", tests_percent: "Успешность",
        tests_questions: "{correct} из {total}", tests_work_errors: "Работа над ошибками",
        tests_no_errors: "Ошибок нет", tests_error_title: "Работа над ошибками",
        tests_error_empty: "В этом квизе нет ошибок.", tests_question: "Вопрос {n} из {total}",
        tests_correct: "Верно", tests_wrong: "Ошибка", tests_result: "Результат: {correct} из {total} · {percent}%",
        tests_result_text: "Результат сохранён в прогрессе.", tests_close: "Закрыть",
        tests_explanation: "Объяснение", tests_score: "Результат",
        review_button: "🎴 Повторение", review_title: "Флеш-карточки", review_kicker: "LEITNER / ПОВТОР", tests_kicker: "ТЕСТЫ", error_kicker: "ОШИБКИ",
        review_setup: "Что повторить сегодня?", review_choose_scope: "Выбери категорию",
        review_all: "Все слова", review_favorites: "⭐ Только избранное", review_by_tag: "По тегам",
        review_tag: "Тег", review_start: "Начать повторение", review_empty: "Нет слов для повторения.",
        review_empty_hint: "Добавь слова или измени фильтр.", review_front: "Слово",
        review_back: "Перевод", review_tap: "Нажми, чтобы перевернуть", review_flip: "Перевернуть",
        review_forgot: "🔴 Забыл", review_remember: "🟢 Помню", review_progress: "{current} / {total}",
        review_complete: "Повторение завершено", review_complete_hint: "Возвращайся завтра — интервалы помогут запомнить.",
        review_due: "К повторению сегодня: {n}", review_context: "Контекст", review_example: "Пример",
        review_speak: "Озвучить", review_close: "Закрыть", review_restart: "Ещё раз",
        review_level: "Уровень {level}", review_tags: "Теги",
        settings_tab_profile: "Профиль", settings_tab_appearance: "Оформление", settings_tab_system: "Система", settings_tab_api: "API-ключи",
        settings_profile_signed_out: "Войди в профиль, чтобы менять никнейм, аватар и пароль.",
        settings_profile_edit: "Редактирование профиля",
        settings_appearance_hint: "Тема и язык интерфейса"
      },
      en: {
        course_panel_lessons: "My lessons", course_panel_tests: "Tests",
        hide_item: "Hide", show_item: "Show", delete_item: "Delete",
        delete_lesson_title: "Delete lesson?", delete_lesson_message: "“{name}” will be removed from the course. This cannot be undone.",
        delete_story_title: "Delete story?", delete_story_message: "“{name}” will be deleted. This cannot be undone.",
        lesson_hidden: "Lesson hidden", lesson_shown: "Lesson visible again", story_hidden: "Story hidden", story_shown: "Story visible again",
        lesson_deleted: "Lesson deleted", story_deleted: "Story deleted",
        hidden_show: "Show hidden ({n})", hidden_hide: "Hide hidden",
        tests_title: "Tests & exams", tests_empty: "No completed quizzes yet.",
        tests_empty_hint: "Complete a quiz in a lesson to see results and error practice.",
        tests_quiz: "Quiz", tests_attempted: "Attempts", tests_percent: "Success",
        tests_questions: "{correct} of {total}", tests_work_errors: "Work on mistakes",
        tests_no_errors: "No mistakes", tests_error_title: "Work on mistakes",
        tests_error_empty: "No mistakes in this quiz.", tests_question: "Question {n} of {total}",
        tests_correct: "Correct", tests_wrong: "Wrong", tests_result: "Result: {correct} of {total} · {percent}%",
        tests_result_text: "Result saved to progress.", tests_close: "Close",
        tests_explanation: "Explanation", tests_score: "Score",
        review_button: "🎴 Review", review_title: "Flashcards", review_kicker: "LEITNER / REVIEW", tests_kicker: "ASSESSMENT", error_kicker: "ERROR / RETRY",
        review_setup: "What to review today?", review_choose_scope: "Choose a category",
        review_all: "All words", review_favorites: "⭐ Favorites only", review_by_tag: "By tag",
        review_tag: "Tag", review_start: "Start review", review_empty: "No words to review.",
        review_empty_hint: "Add words or change the filter.", review_front: "Word",
        review_back: "Translation", review_tap: "Tap to flip", review_flip: "Flip",
        review_forgot: "🔴 Forgot", review_remember: "🟢 Remember", review_progress: "{current} / {total}",
        review_complete: "Review complete", review_complete_hint: "Come back tomorrow — intervals help you remember.",
        review_due: "Due today: {n}", review_context: "Context", review_example: "Example",
        review_speak: "Speak", review_close: "Close", review_restart: "Again",
        review_level: "Level {level}", review_tags: "Tags",
        settings_tab_profile: "Profile", settings_tab_appearance: "Appearance", settings_tab_system: "System", settings_tab_api: "API keys",
        settings_profile_signed_out: "Sign in to change your nickname, avatar and password.",
        settings_profile_edit: "Edit profile",
        settings_appearance_hint: "Theme and app language"
      },
      da: {
        course_panel_lessons: "Mine lektioner", course_panel_tests: "Tests",
        hide_item: "Skjul", show_item: "Vis", delete_item: "Slet",
        delete_lesson_title: "Slet lektion?", delete_lesson_message: "“{name}” fjernes fra kurset. Det kan ikke fortrydes.",
        delete_story_title: "Slet historie?", delete_story_message: "“{name}” slettes. Det kan ikke fortrydes.",
        lesson_hidden: "Lektion skjult", lesson_shown: "Lektion synlig igen", story_hidden: "Historie skjult", story_shown: "Historie synlig igen",
        lesson_deleted: "Lektion slettet", story_deleted: "Historie slettet",
        hidden_show: "Vis skjulte ({n})", hidden_hide: "Skjul skjulte",
        tests_title: "Tests & eksamener", tests_empty: "Ingen gennemførte quizzer endnu.",
        tests_empty_hint: "Gennemfør en quiz i en lektion for at se resultat og fejltræning.",
        tests_quiz: "Quiz", tests_attempted: "Forsøg", tests_percent: "Succes",
        tests_questions: "{correct} af {total}", tests_work_errors: "Arbejd med fejl",
        tests_no_errors: "Ingen fejl", tests_error_title: "Arbejd med fejl",
        tests_error_empty: "Ingen fejl i denne quiz.", tests_question: "Spørgsmål {n} af {total}",
        tests_correct: "Korrekt", tests_wrong: "Forkert", tests_result: "Resultat: {correct} af {total} · {percent}%",
        tests_result_text: "Resultatet er gemt i fremskridtet.", tests_close: "Luk",
        tests_explanation: "Forklaring", tests_score: "Resultat",
        review_button: "🎴 Gentagelse", review_title: "Flashkort", review_kicker: "LEITNER / GENTAGELSE", tests_kicker: "VURDERING", error_kicker: "FEJL / RETRY",
        review_setup: "Hvad vil du gentage i dag?", review_choose_scope: "Vælg kategori",
        review_all: "Alle ord", review_favorites: "⭐ Kun favoritter", review_by_tag: "Efter tag",
        review_tag: "Tag", review_start: "Start gentagelse", review_empty: "Ingen ord at gentage.",
        review_empty_hint: "Tilføj ord eller skift filter.", review_front: "Ord",
        review_back: "Oversættelse", review_tap: "Tryk for at vende", review_flip: "Vend",
        review_forgot: "🔴 Glemt", review_remember: "🟢 Husker", review_progress: "{current} / {total}",
        review_complete: "Gentagelsen er færdig", review_complete_hint: "Kom tilbage i morgen — intervaller hjælper hukommelsen.",
        review_due: "Til gentagelse i dag: {n}", review_context: "Kontekst", review_example: "Eksempel",
        review_speak: "Læs op", review_close: "Luk", review_restart: "Igen",
        review_level: "Niveau {level}", review_tags: "Tags",
        settings_tab_profile: "Profil", settings_tab_appearance: "Udseende", settings_tab_system: "System", settings_tab_api: "API-nøgler",
        settings_profile_signed_out: "Log ind for at ændre kaldenavn, avatar og adgangskode.",
        settings_profile_edit: "Rediger profil",
        settings_appearance_hint: "Tema og app-sprog"
      },
      tr: {
        course_panel_lessons: "Derslerim", course_panel_tests: "Testler",
        hide_item: "Gizle", show_item: "Göster", delete_item: "Sil",
        delete_lesson_title: "Ders silinsin mi?", delete_lesson_message: "“{name}” kurstan kaldırılacak. Bu geri alınamaz.",
        delete_story_title: "Hikâye silinsin mi?", delete_story_message: "“{name}” silinecek. Bu geri alınamaz.",
        lesson_hidden: "Ders gizlendi", lesson_shown: "Ders yeniden görünür", story_hidden: "Hikâye gizlendi", story_shown: "Hikâye yeniden görünür",
        lesson_deleted: "Ders silindi", story_deleted: "Hikâye silindi",
        hidden_show: "Gizlileri göster ({n})", hidden_hide: "Gizlileri sakla",
        tests_title: "Testler ve sınavlar", tests_empty: "Henüz tamamlanmış test yok.",
        tests_empty_hint: "Sonuç ve hata çalışması için bir dersteki testi tamamla.",
        tests_quiz: "Test", tests_attempted: "Deneme", tests_percent: "Başarı",
        tests_questions: "{correct} / {total}", tests_work_errors: "Hatalar üzerinde çalış",
        tests_no_errors: "Hata yok", tests_error_title: "Hatalar üzerinde çalış",
        tests_error_empty: "Bu testte hata yok.", tests_question: "Soru {n} / {total}",
        tests_correct: "Doğru", tests_wrong: "Yanlış", tests_result: "Sonuç: {correct} / {total} · {percent}%",
        tests_result_text: "Sonuç ilerlemeye kaydedildi.", tests_close: "Kapat",
        tests_explanation: "Açıklama", tests_score: "Sonuç",
        review_button: "🎴 Tekrar", review_title: "Bilgi kartları", review_kicker: "LEITNER / TEKRAR", tests_kicker: "DEĞERLENDİRME", error_kicker: "HATA / TEKRAR",
        review_setup: "Bugün neyi tekrar edeceksin?", review_choose_scope: "Kategori seç",
        review_all: "Tüm kelimeler", review_favorites: "⭐ Sadece favoriler", review_by_tag: "Etikete göre",
        review_tag: "Etiket", review_start: "Tekrara başla", review_empty: "Tekrar edilecek kelime yok.",
        review_empty_hint: "Kelime ekle veya filtreyi değiştir.", review_front: "Kelime",
        review_back: "Çeviri", review_tap: "Çevirmek için dokun", review_flip: "Çevir",
        review_forgot: "🔴 Unuttum", review_remember: "🟢 Hatırladım", review_progress: "{current} / {total}",
        review_complete: "Tekrar tamamlandı", review_complete_hint: "Yarın tekrar gel — aralıklar hatırlamaya yardımcı olur.",
        review_due: "Bugün tekrar: {n}", review_context: "Bağlam", review_example: "Örnek",
        review_speak: "Seslendir", review_close: "Kapat", review_restart: "Tekrar",
        review_level: "Seviye {level}", review_tags: "Etiketler",
        settings_tab_profile: "Profil", settings_tab_appearance: "Görünüm", settings_tab_system: "Sistem", settings_tab_api: "API anahtarları",
        settings_profile_signed_out: "Takma ad, avatar ve şifre değiştirmek için giriş yap.",
        settings_profile_edit: "Profili düzenle",
        settings_appearance_hint: "Tema ve uygulama dili"
      }
    };
    Object.entries(C1_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const C2_UI_TRANSLATIONS = {
      ru: {
        gemini_checking: "Проверяю ключ и модели…", gemini_connected_model: "Подключено · {model}",
        gemini_error_400: "Неверный API-ключ Gemini.", gemini_error_403: "Доступ к Gemini ограничен (регион или ключ).",
        gemini_error_429: "Превышен лимит запросов Gemini. Попробуй позже.", gemini_error_timeout: "Gemini не ответил вовремя.",
        gemini_error_network: "Нет сети или Gemini недоступен.", gemini_error_missing_key: "Сначала добавь Gemini API-ключ в настройках.",
        gemini_error_models: "Не удалось получить список моделей Gemini.", gemini_error_generic: "Ошибка Gemini. Попробуй ещё раз.",
        gemini_error_parse: "Ответ Gemini не удалось разобрать.", gemini_error_empty: "Gemini вернул пустой ответ.",
        gemini_error_validation: "JSON не прошёл валидацию.",
        ai_explain: "ИИ-Разбор", ai_analysis_title: "ИИ-Разбор", ai_analysis_loading: "Разбираю фразу…",
        ai_analysis_empty: "Нет выделенного текста.", ai_analysis_need_key: "Добавь Gemini API-ключ в настройках, чтобы использовать ИИ-Разбор.",
        ai_analysis_close: "Закрыть", ai_analysis_context: "Контекст",
        ai_studio_title: "AI Studio", ai_studio_open: "Открыть AI Studio", ai_studio_kicker: "AI STUDIO / ГЕНЕРАТОР", ai_explain_kicker: "AI / РАЗБОР", ai_studio_hint_badge: "AI / JSON",
        ai_studio_hint: "Генерация уроков, историй и слов по диагностике слабых мест.",
        ai_studio_diag_title: "Микро-диагностика", ai_studio_diag_hint: "Ответь на 4 вопроса — AI подстроит материал.",
        ai_diag_skill: "Что даётся сложнее?", ai_diag_grammar: "Какая тема грамматики?",
        ai_diag_practice: "Какой формат практики?", ai_diag_level: "Какой уровень?",
        ai_skill_grammar: "Грамматика", ai_skill_vocab: "Словарь", ai_skill_reading: "Чтение", ai_skill_writing: "Письмо",
        ai_grammar_tenses: "Времена", ai_grammar_articles: "Артикли", ai_grammar_prepositions: "Предлоги", ai_grammar_word_order: "Порядок слов",
        ai_practice_reading: "Чтение", ai_practice_writing: "Письмо", ai_practice_quiz: "Квиз", ai_practice_dialogue: "Диалог",
        ai_level_a1: "A1 — начальный", ai_level_a2: "A2 — базовый", ai_level_b1: "B1 — средний", ai_level_b2: "B2 — выше среднего",
        ai_studio_type: "Что создать?", ai_type_lessons: "Урок", ai_type_stories: "История", ai_type_vocab: "Словарь",
        ai_studio_topic: "Тема", ai_topic_placeholder: "Например: путешествия", ai_topic_general: "общая практика",
        ai_studio_level: "Уровень", ai_generate: "Сгенерировать", ai_generating: "Генерирую контент…",
        ai_diag_required: "Ответь на все вопросы диагностики.", ai_preview_title: "Предпросмотр JSON",
        ai_preview_hint: "Проверь материал перед добавлением в курс.", ai_import: "Добавить в курс",
        ai_back: "Назад", ai_close: "Закрыть", ai_generated: "Контент сгенерирован. Проверь JSON.",
        ai_imported: "Добавлено: уроков {lessons}, историй {stories}, слов {vocab}.", ai_invalid_json: "Ответ не является валидным JSON.",
        ai_invalid_schema: "JSON не соответствует схеме.", ai_empty_response: "Пустой ответ.", ai_need_key: "Сначала добавь Gemini API-ключ.",
        ai_open_key: "Открыть настройки ключа", ai_model: "Модель: {model}", ai_weak_areas: "Слабые места: {areas}",
        ai_validation: "Проверяю JSON…", ai_key_hint: "Ключ хранится только в этом браузере."
      },
      en: {
        gemini_checking: "Checking key and models…", gemini_connected_model: "Connected · {model}",
        gemini_error_400: "Invalid Gemini API key.", gemini_error_403: "Gemini access is restricted (region or key).",
        gemini_error_429: "Gemini rate limit exceeded. Try again later.", gemini_error_timeout: "Gemini did not respond in time.",
        gemini_error_network: "No network or Gemini is unavailable.", gemini_error_missing_key: "Add a Gemini API key in settings first.",
        gemini_error_models: "Could not load the Gemini model list.", gemini_error_generic: "Gemini error. Please try again.",
        gemini_error_parse: "Could not parse the Gemini response.", gemini_error_empty: "Gemini returned an empty response.",
        gemini_error_validation: "JSON did not pass validation.",
        ai_explain: "AI explain", ai_analysis_title: "AI explain", ai_analysis_loading: "Analysing the phrase…",
        ai_analysis_empty: "No text selected.", ai_analysis_need_key: "Add a Gemini API key in settings to use AI explain.",
        ai_analysis_close: "Close", ai_analysis_context: "Context",
        ai_studio_title: "AI Studio", ai_studio_open: "Open AI Studio", ai_studio_kicker: "AI STUDIO / GENERATOR", ai_explain_kicker: "AI / EXPLAIN", ai_studio_hint_badge: "AI / JSON",
        ai_studio_hint: "Generate lessons, stories and vocabulary from a weak-spot diagnosis.",
        ai_studio_diag_title: "Micro-diagnostics", ai_studio_diag_hint: "Answer 4 questions — AI will adapt the material.",
        ai_diag_skill: "What feels hardest?", ai_diag_grammar: "Which grammar topic?",
        ai_diag_practice: "Which practice format?", ai_diag_level: "Which level?",
        ai_skill_grammar: "Grammar", ai_skill_vocab: "Vocabulary", ai_skill_reading: "Reading", ai_skill_writing: "Writing",
        ai_grammar_tenses: "Tenses", ai_grammar_articles: "Articles", ai_grammar_prepositions: "Prepositions", ai_grammar_word_order: "Word order",
        ai_practice_reading: "Reading", ai_practice_writing: "Writing", ai_practice_quiz: "Quiz", ai_practice_dialogue: "Dialogue",
        ai_level_a1: "A1 — beginner", ai_level_a2: "A2 — elementary", ai_level_b1: "B1 — intermediate", ai_level_b2: "B2 — upper intermediate",
        ai_studio_type: "What to create?", ai_type_lessons: "Lesson", ai_type_stories: "Story", ai_type_vocab: "Vocabulary",
        ai_studio_topic: "Topic", ai_topic_placeholder: "For example: travel", ai_topic_general: "general practice",
        ai_studio_level: "Level", ai_generate: "Generate", ai_generating: "Generating content…",
        ai_diag_required: "Answer all diagnostic questions.", ai_preview_title: "JSON preview",
        ai_preview_hint: "Review the material before adding it to the course.", ai_import: "Add to course",
        ai_back: "Back", ai_close: "Close", ai_generated: "Content generated. Review the JSON.",
        ai_imported: "Added: {lessons} lessons, {stories} stories, {vocab} words.", ai_invalid_json: "The response is not valid JSON.",
        ai_invalid_schema: "JSON does not match the schema.", ai_empty_response: "Empty response.", ai_need_key: "Add a Gemini API key first.",
        ai_open_key: "Open key settings", ai_model: "Model: {model}", ai_weak_areas: "Weak spots: {areas}",
        ai_validation: "Validating JSON…", ai_key_hint: "The key is stored only in this browser."
      },
      da: {
        gemini_checking: "Tjekker nøgle og modeller…", gemini_connected_model: "Forbundet · {model}",
        gemini_error_400: "Ugyldig Gemini API-nøgle.", gemini_error_403: "Gemini-adgang er begrænset (region eller nøgle).",
        gemini_error_429: "Gemini-grænsen er nået. Prøv igen senere.", gemini_error_timeout: "Gemini svarede ikke i tide.",
        gemini_error_network: "Ingen netværk eller Gemini er utilgængelig.", gemini_error_missing_key: "Tilføj en Gemini API-nøgle i indstillingerne først.",
        gemini_error_models: "Kunne ikke hente Gemini-modellisten.", gemini_error_generic: "Gemini-fejl. Prøv igen.",
        gemini_error_parse: "Gemini-svaret kunne ikke læses.", gemini_error_empty: "Gemini returnerede et tomt svar.",
        gemini_error_validation: "JSON bestod ikke valideringen.",
        ai_explain: "AI-forklaring", ai_analysis_title: "AI-forklaring", ai_analysis_loading: "Analyserer sætningen…",
        ai_analysis_empty: "Ingen tekst valgt.", ai_analysis_need_key: "Tilføj en Gemini API-nøgle i indstillingerne for at bruge AI-forklaring.",
        ai_analysis_close: "Luk", ai_analysis_context: "Kontekst",
        ai_studio_title: "AI Studio", ai_studio_open: "Åbn AI Studio", ai_studio_kicker: "AI STUDIO / GENERATOR", ai_explain_kicker: "AI / FORKLARING", ai_studio_hint_badge: "AI / JSON",
        ai_studio_hint: "Generér lektioner, historier og ord ud fra en svaghedsdiagnose.",
        ai_studio_diag_title: "Mikrodiagnose", ai_studio_diag_hint: "Svar på 4 spørgsmål — AI tilpasser materialet.",
        ai_diag_skill: "Hvad er sværest?", ai_diag_grammar: "Hvilket grammatikemne?",
        ai_diag_practice: "Hvilken øvelsesform?", ai_diag_level: "Hvilket niveau?",
        ai_skill_grammar: "Grammatik", ai_skill_vocab: "Ordforråd", ai_skill_reading: "Læsning", ai_skill_writing: "Skrivning",
        ai_grammar_tenses: "Tider", ai_grammar_articles: "Artikler", ai_grammar_prepositions: "Præpositioner", ai_grammar_word_order: "Ordstilling",
        ai_practice_reading: "Læsning", ai_practice_writing: "Skrivning", ai_practice_quiz: "Quiz", ai_practice_dialogue: "Dialog",
        ai_level_a1: "A1 — begynder", ai_level_a2: "A2 — elementær", ai_level_b1: "B1 — mellem", ai_level_b2: "B2 — øvre mellem",
        ai_studio_type: "Hvad skal der laves?", ai_type_lessons: "Lektion", ai_type_stories: "Historie", ai_type_vocab: "Ordforråd",
        ai_studio_topic: "Emne", ai_topic_placeholder: "For eksempel: rejser", ai_topic_general: "generel øvelse",
        ai_studio_level: "Niveau", ai_generate: "Generér", ai_generating: "Genererer indhold…",
        ai_diag_required: "Svar på alle diagnosespørgsmål.", ai_preview_title: "JSON-forhåndsvisning",
        ai_preview_hint: "Gennemse materialet, før det føjes til kurset.", ai_import: "Føj til kurset",
        ai_back: "Tilbage", ai_close: "Luk", ai_generated: "Indhold genereret. Gennemse JSON.",
        ai_imported: "Tilføjet: {lessons} lektioner, {stories} historier, {vocab} ord.", ai_invalid_json: "Svaret er ikke gyldig JSON.",
        ai_invalid_schema: "JSON matcher ikke skemaet.", ai_empty_response: "Tomt svar.", ai_need_key: "Tilføj en Gemini API-nøgle først.",
        ai_open_key: "Åbn nøgleindstillinger", ai_model: "Model: {model}", ai_weak_areas: "Svagheder: {areas}",
        ai_validation: "Validerer JSON…", ai_key_hint: "Nøglen gemmes kun i denne browser."
      },
      tr: {
        gemini_checking: "Anahtar ve modeller kontrol ediliyor…", gemini_connected_model: "Bağlandı · {model}",
        gemini_error_400: "Geçersiz Gemini API anahtarı.", gemini_error_403: "Gemini erişimi kısıtlı (bölge veya anahtar).",
        gemini_error_429: "Gemini istek sınırı aşıldı. Daha sonra dene.", gemini_error_timeout: "Gemini zamanında yanıt vermedi.",
        gemini_error_network: "Ağ yok veya Gemini kullanılamıyor.", gemini_error_missing_key: "Önce ayarlardan Gemini API anahtarı ekle.",
        gemini_error_models: "Gemini model listesi alınamadı.", gemini_error_generic: "Gemini hatası. Tekrar dene.",
        gemini_error_parse: "Gemini yanıtı ayrıştırılamadı.", gemini_error_empty: "Gemini boş yanıt döndürdü.",
        gemini_error_validation: "JSON doğrulamadan geçmedi.",
        ai_explain: "✨ AI açıklaması", ai_analysis_title: "AI açıklaması", ai_analysis_loading: "İfade analiz ediliyor…",
        ai_analysis_empty: "Seçili metin yok.", ai_analysis_need_key: "AI açıklaması için ayarlardan Gemini API anahtarı ekle.",
        ai_analysis_close: "Kapat", ai_analysis_context: "Bağlam",
        ai_studio_title: "AI Studio", ai_studio_open: "AI Studio'yu aç", ai_studio_kicker: "AI STUDIO / ÜRETİCİ", ai_explain_kicker: "AI / AÇIKLAMA", ai_studio_hint_badge: "AI / JSON",
        ai_studio_hint: "Zayıf nokta teşhisine göre ders, hikâye ve kelime üret.",
        ai_studio_diag_title: "Mikro teşhis", ai_studio_diag_hint: "4 soruyu yanıtla — AI materyali uyarlasın.",
        ai_diag_skill: "En zor gelen ne?", ai_diag_grammar: "Hangi dil bilgisi konusu?",
        ai_diag_practice: "Hangi pratik biçimi?", ai_diag_level: "Hangi seviye?",
        ai_skill_grammar: "Dil bilgisi", ai_skill_vocab: "Kelime", ai_skill_reading: "Okuma", ai_skill_writing: "Yazma",
        ai_grammar_tenses: "Zamanlar", ai_grammar_articles: "Artikeller", ai_grammar_prepositions: "Edatlar", ai_grammar_word_order: "Kelime sırası",
        ai_practice_reading: "Okuma", ai_practice_writing: "Yazma", ai_practice_quiz: "Test", ai_practice_dialogue: "Diyalog",
        ai_level_a1: "A1 — başlangıç", ai_level_a2: "A2 — temel", ai_level_b1: "B1 — orta", ai_level_b2: "B2 — orta üstü",
        ai_studio_type: "Ne oluşturulsun?", ai_type_lessons: "Ders", ai_type_stories: "Hikâye", ai_type_vocab: "Kelime",
        ai_studio_topic: "Konu", ai_topic_placeholder: "Örneğin: seyahat", ai_topic_general: "genel pratik",
        ai_studio_level: "Seviye", ai_generate: "Üret", ai_generating: "İçerik üretiliyor…",
        ai_diag_required: "Tüm teşhis sorularını yanıtla.", ai_preview_title: "JSON önizleme",
        ai_preview_hint: "Materyali kursa eklemeden önce incele.", ai_import: "Kursa ekle",
        ai_back: "Geri", ai_close: "Kapat", ai_generated: "İçerik üretildi. JSON'u incele.",
        ai_imported: "Eklendi: {lessons} ders, {stories} hikâye, {vocab} kelime.", ai_invalid_json: "Yanıt geçerli JSON değil.",
        ai_invalid_schema: "JSON şemaya uymuyor.", ai_empty_response: "Boş yanıt.", ai_need_key: "Önce Gemini API anahtarı ekle.",
        ai_open_key: "Anahtar ayarlarını aç", ai_model: "Model: {model}", ai_weak_areas: "Zayıf noktalar: {areas}",
        ai_validation: "JSON doğrulanıyor…", ai_key_hint: "Anahtar yalnızca bu tarayıcıda saklanır."
      }
    };
    Object.entries(C2_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const D1_UI_TRANSLATIONS = {
      ru: {
        sync_updated_remote: "Обновлено с другого устройства",
        sync_language_switched: "Курс «{language}» больше недоступен. Открыт «{next}»."
      },
      en: {
        sync_updated_remote: "Updated from another device",
        sync_language_switched: "“{language}” is no longer available. Switched to “{next}”."
      },
      da: {
        sync_updated_remote: "Opdateret fra en anden enhed",
        sync_language_switched: "“{language}” er ikke længere tilgængelig. Skiftede til “{next}”."
      },
      tr: {
        sync_updated_remote: "Başka bir cihazdan güncellendi",
        sync_language_switched: "“{language}” artık kullanılamıyor. “{next}” diline geçildi."
      }
    };
    Object.entries(D1_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const D2_UI_TRANSLATIONS = {
      ru: {
        gemini_model_label: "Модель Gemini", gemini_model_refresh: "Обновить список",
        gemini_model_loading: "Загружаю список моделей…", gemini_model_empty: "Нет моделей с generateContent.",
        gemini_model_current: "Выбрано: {model}", gemini_model_recommended: "рекомендуется",
        gemini_model_stable: "стабильная", gemini_model_preview: "preview", gemini_model_lite: "lite",
        gemini_model_saved: "Модель сохранена: {model}", gemini_model_refreshed: "Список моделей обновлён.",
        gemini_model_not_found: "Сохранённая модель недоступна. Выбери другую.",
        gemini_model_testing: "Проверяю generateContent…", gemini_model_works: "Модель {model} работает.",
        gemini_model_failed: "Модель {model} не ответила.",
        gemini_fallback_used: "Модель {requested} недоступна; ответила {actual}.",
        gemini_make_primary: "Сделать основной", gemini_primary_saved: "Основная модель: {model}",
        gemini_retry: "Повторить",
        gemini_error_400_key: "Неверный API-ключ Gemini.",
        gemini_error_400_request: "Gemini отклонил запрос (400). Проверь параметры.",
        gemini_error_region: "Gemini API недоступен в этом регионе.",
        gemini_error_401: "Ключ Gemini не авторизован. Проверь ключ и проект.",
        gemini_error_403: "Доступ к Gemini запрещён: ключ без прав, API не включён или регион ограничен.",
        gemini_error_404: "Модель недоступна. Выбери другую модель в настройках.",
        gemini_error_429_daily: "Дневная квота Gemini исчерпана. Выбери другую модель или подожди{retry}.",
        gemini_error_429_minute: "Минутный лимит Gemini. Выбери другую модель или подожди{retry}.",
        gemini_error_429: "Превышен лимит Gemini. Выбери другую модель или подожди{retry}.",
        gemini_error_5xx: "Сервис Gemini перегружен или временно недоступен. Повтори позже.",
        gemini_error_blocked: "Запрос заблокирован Gemini: {reason}.",
        gemini_error_safety: "Ответ остановлен фильтром безопасности Gemini.",
        gemini_error_recitation: "Ответ остановлен из-за ограничений цитирования.",
        gemini_error_finish: "Генерация остановлена: {reason}.",
        gemini_error_max_tokens: "Модель потратила лимит на рассуждения и не вернула текст.",
        gemini_error_technical: "Техническая деталь"
      },
      en: {
        gemini_model_label: "Gemini model", gemini_model_refresh: "Refresh list",
        gemini_model_loading: "Loading models…", gemini_model_empty: "No models with generateContent.",
        gemini_model_current: "Selected: {model}", gemini_model_recommended: "recommended",
        gemini_model_stable: "stable", gemini_model_preview: "preview", gemini_model_lite: "lite",
        gemini_model_saved: "Model saved: {model}", gemini_model_refreshed: "Model list refreshed.",
        gemini_model_not_found: "The saved model is unavailable. Choose another.",
        gemini_model_testing: "Testing generateContent…", gemini_model_works: "Model {model} works.",
        gemini_model_failed: "Model {model} did not answer.",
        gemini_fallback_used: "Model {requested} is unavailable; {actual} answered.",
        gemini_make_primary: "Make primary", gemini_primary_saved: "Primary model: {model}",
        gemini_retry: "Retry",
        gemini_error_400_key: "Invalid Gemini API key.",
        gemini_error_400_request: "Gemini rejected the request (400). Check the parameters.",
        gemini_error_region: "Gemini API is unavailable in this region.",
        gemini_error_401: "Gemini key is not authorized. Check the key and project.",
        gemini_error_403: "Gemini access denied: key permissions, API not enabled, or region restricted.",
        gemini_error_404: "Model unavailable. Choose another model in settings.",
        gemini_error_429_daily: "Gemini daily quota is exhausted. Choose another model or wait{retry}.",
        gemini_error_429_minute: "Gemini per-minute limit reached. Choose another model or wait{retry}.",
        gemini_error_429: "Gemini rate limit reached. Choose another model or wait{retry}.",
        gemini_error_5xx: "Gemini is overloaded or temporarily unavailable. Try again later.",
        gemini_error_blocked: "Gemini blocked the request: {reason}.",
        gemini_error_safety: "The response was stopped by Gemini safety filters.",
        gemini_error_recitation: "The response was stopped by recitation limits.",
        gemini_error_finish: "Generation stopped: {reason}.",
        gemini_error_max_tokens: "The model used the token budget for reasoning and returned no text.",
        gemini_error_technical: "Technical detail"
      },
      da: {
        gemini_model_label: "Gemini-model", gemini_model_refresh: "Opdater listen",
        gemini_model_loading: "Indlæser modeller…", gemini_model_empty: "Ingen modeller med generateContent.",
        gemini_model_current: "Valgt: {model}", gemini_model_recommended: "anbefalet",
        gemini_model_stable: "stabil", gemini_model_preview: "preview", gemini_model_lite: "lite",
        gemini_model_saved: "Model gemt: {model}", gemini_model_refreshed: "Modellisten er opdateret.",
        gemini_model_not_found: "Den gemte model er utilgængelig. Vælg en anden.",
        gemini_model_testing: "Tester generateContent…", gemini_model_works: "Modellen {model} virker.",
        gemini_model_failed: "Modellen {model} svarede ikke.",
        gemini_fallback_used: "Modellen {requested} er utilgængelig; {actual} svarede.",
        gemini_make_primary: "Gør til primær", gemini_primary_saved: "Primær model: {model}",
        gemini_retry: "Prøv igen",
        gemini_error_400_key: "Ugyldig Gemini API-nøgle.",
        gemini_error_400_request: "Gemini afviste anmodningen (400). Tjek parametrene.",
        gemini_error_region: "Gemini API er utilgængelig i denne region.",
        gemini_error_401: "Gemini-nøglen er ikke autoriseret. Tjek nøgle og projekt.",
        gemini_error_403: "Gemini-adgang afvist: nøgle tilladelser, API ikke aktiveret eller region begrænset.",
        gemini_error_404: "Modellen er utilgængelig. Vælg en anden i indstillingerne.",
        gemini_error_429_daily: "Gemini dagskvote er brugt. Vælg en anden model eller vent{retry}.",
        gemini_error_429_minute: "Gemini minutgrænse nået. Vælg en anden model eller vent{retry}.",
        gemini_error_429: "Gemini-grænsen er nået. Vælg en anden model eller vent{retry}.",
        gemini_error_5xx: "Gemini er overbelastet eller midlertidigt utilgængelig. Prøv senere.",
        gemini_error_blocked: "Gemini blokerede anmodningen: {reason}.",
        gemini_error_safety: "Svaret blev stoppet af Geminis sikkerhedsfiltre.",
        gemini_error_recitation: "Svaret blev stoppet af citatgrænser.",
        gemini_error_finish: "Genereringen stoppede: {reason}.",
        gemini_error_max_tokens: "Modellen brugte tokenbudgettet på ræsonnement og returnerede ingen tekst.",
        gemini_error_technical: "Teknisk detalje"
      },
      tr: {
        gemini_model_label: "Gemini modeli", gemini_model_refresh: "Listeyi yenile",
        gemini_model_loading: "Modeller yükleniyor…", gemini_model_empty: "generateContent destekleyen model yok.",
        gemini_model_current: "Seçili: {model}", gemini_model_recommended: "önerilen",
        gemini_model_stable: "kararlı", gemini_model_preview: "preview", gemini_model_lite: "lite",
        gemini_model_saved: "Model kaydedildi: {model}", gemini_model_refreshed: "Model listesi yenilendi.",
        gemini_model_not_found: "Kayıtlı model kullanılamıyor. Başka bir model seç.",
        gemini_model_testing: "generateContent test ediliyor…", gemini_model_works: "{model} modeli çalışıyor.",
        gemini_model_failed: "{model} modeli yanıt vermedi.",
        gemini_fallback_used: "{requested} kullanılamıyor; {actual} yanıtladı.",
        gemini_make_primary: "Ana model yap", gemini_primary_saved: "Ana model: {model}",
        gemini_retry: "Tekrar dene",
        gemini_error_400_key: "Geçersiz Gemini API anahtarı.",
        gemini_error_400_request: "Gemini isteği reddetti (400). Parametreleri kontrol et.",
        gemini_error_region: "Gemini API bu bölgede kullanılamıyor.",
        gemini_error_401: "Gemini anahtarı yetkili değil. Anahtarı ve projeyi kontrol et.",
        gemini_error_403: "Gemini erişimi reddedildi: anahtar izinleri, API kapalı veya bölge kısıtlı.",
        gemini_error_404: "Model kullanılamıyor. Ayarlardan başka bir model seç.",
        gemini_error_429_daily: "Gemini günlük kotası doldu. Başka model seç veya bekle{retry}.",
        gemini_error_429_minute: "Gemini dakikalık sınırına ulaşıldı. Başka model seç veya bekle{retry}.",
        gemini_error_429: "Gemini sınırına ulaşıldı. Başka model seç veya bekle{retry}.",
        gemini_error_5xx: "Gemini aşırı yüklü veya geçici olarak kullanılamıyor. Daha sonra dene.",
        gemini_error_blocked: "Gemini isteği engelledi: {reason}.",
        gemini_error_safety: "Yanıt Gemini güvenlik filtreleri tarafından durduruldu.",
        gemini_error_recitation: "Yanıt alıntı sınırları nedeniyle durduruldu.",
        gemini_error_finish: "Üretim durdu: {reason}.",
        gemini_error_max_tokens: "Model token bütçesini akıl yürütmeye harcadı ve metin döndürmedi.",
        gemini_error_technical: "Teknik ayrıntı"
      }
    };
    Object.entries(D2_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const D3_UI_TRANSLATIONS = {
      ru: {
        ai_chat_kicker: "AI-МЕТОДИСТ / ЧАТ", ai_chat_new: "Новый чат", ai_chat_send: "Отправить",
        ai_chat_placeholder: "Напиши запрос…", ai_chat_hint: "Enter — отправить · Shift+Enter — новая строка",
        ai_chat_welcome: "Привет! Я помогу собрать урок, историю или словарь. Выбери формат или просто напиши, что нужно.",
        ai_chat_welcome_hint: "Можно ответить на пару вопросов или сразу дать свой промт.",
        ai_chat_choose: "Что создаём?",
        ai_chat_lesson: "Урок", ai_chat_story: "История", ai_chat_vocab: "Словарь",
        ai_chat_auto: "Придумай сам", ai_chat_custom: "У меня есть свой промт", ai_chat_json: "Вставить готовый JSON",
        ai_chat_diagnose: "Определить мои слабые места",
        ai_chat_topic_question: "О чём сделать материал?", ai_chat_level_question: "Какой уровень?",
        ai_chat_blocks_question: "Какие блоки включить?",
        ai_chat_blocks_all: "Все блоки", ai_chat_blocks_ai: "На усмотрение ИИ", ai_chat_blocks_apply: "Применить",
        ai_block_theory: "Теория", ai_block_reading: "Чтение", ai_block_dialogue: "Диалог", ai_block_quiz: "Квиз", ai_block_writing: "Письмо",
        ai_chat_count_question: "Сколько слов?", ai_count_ten: "10 слов", ai_count_twenty: "20 слов", ai_count_thirty: "30 слов",
        ai_chat_length_question: "Какая длина?", ai_length_short: "Короткая", ai_length_medium: "Средняя", ai_length_long: "Длинная",
        ai_skip: "Пропустить / на твоё усмотрение",
        ai_chat_custom_prompt: "Напиши свой промт — отправлю его как есть с системной JSON-схемой.",
        ai_chat_json_prompt: "Вставь готовый JSON. Gemini не вызывается — сразу проверю схему и покажу карточку.",
        ai_chat_diag_intro: "Ответь на 4 коротких вопроса — я учту слабые места. Можно пропустить.",
        ai_chat_diag_skip: "Пропустить диагностику", ai_chat_diag_done: "Слабые места учтены.",
        ai_chat_diag_cancelled: "Диагностика пропущена — сделаю по своему усмотрению.",
        ai_chat_status_key: "Проверяю ключ…", ai_chat_status_model: "Модель: {model}",
        ai_chat_generating: "Генерирую материал…", ai_chat_validating: "Проверяю JSON…", ai_chat_done: "Готово",
        ai_chat_error: "Не получилось", ai_chat_action_retry: "Повторить", ai_chat_action_change_model: "Сменить модель",
        ai_chat_action_key: "Открыть настройки ключа", ai_chat_action_simplify: "Упростить запрос",
        ai_chat_action_add: "Добавить в курс", ai_chat_action_regenerate: "Сгенерировать заново",
        ai_chat_action_refine: "Изменить запрос", ai_chat_show_json: "Показать JSON",
        ai_chat_preview: "Предпросмотр", ai_chat_preview_blocks: "Блоки", ai_chat_preview_questions: "Вопросов: {n}",
        ai_chat_preview_words: "Слов: {n}", ai_chat_imported: "Добавлено в курс.",
        ai_chat_custom_received: "Принял промт — генерирую по нему.",
        ai_chat_refine_hint: "Напиши, что изменить в результате…", ai_chat_refine_sent: "Уточняю результат…",
        ai_chat_json_invalid: "Не удалось распознать JSON для урока, истории или словаря.",
        ai_chat_no_key: "Для генерации нужен Gemini API-ключ.",
        ai_chat_model_ready: "Модель готова: {model}"
      },
      en: {
        ai_chat_kicker: "AI MENTOR / CHAT", ai_chat_new: "New chat", ai_chat_send: "Send",
        ai_chat_placeholder: "Write a request…", ai_chat_hint: "Enter — send · Shift+Enter — new line",
        ai_chat_welcome: "Hi! I can build a lesson, story or vocabulary set. Pick a format or just tell me what you need.",
        ai_chat_welcome_hint: "Answer a couple of questions or give your own prompt right away.",
        ai_chat_choose: "What shall we create?",
        ai_chat_lesson: "Lesson", ai_chat_story: "Story", ai_chat_vocab: "Vocabulary",
        ai_chat_auto: "Surprise me", ai_chat_custom: "I have a prompt", ai_chat_json: "Paste ready JSON",
        ai_chat_diagnose: "Find my weak spots",
        ai_chat_topic_question: "What should it be about?", ai_chat_level_question: "Which level?",
        ai_chat_blocks_question: "Which blocks should I include?",
        ai_chat_blocks_all: "All blocks", ai_chat_blocks_ai: "Let AI decide", ai_chat_blocks_apply: "Apply",
        ai_block_theory: "Theory", ai_block_reading: "Reading", ai_block_dialogue: "Dialogue", ai_block_quiz: "Quiz", ai_block_writing: "Writing",
        ai_chat_count_question: "How many words?", ai_count_ten: "10 words", ai_count_twenty: "20 words", ai_count_thirty: "30 words",
        ai_chat_length_question: "How long?", ai_length_short: "Short", ai_length_medium: "Medium", ai_length_long: "Long",
        ai_skip: "Skip / let AI decide",
        ai_chat_custom_prompt: "Write your prompt — I will send it as-is with the JSON system schema.",
        ai_chat_json_prompt: "Paste ready JSON. Gemini is not called — I will validate it and show a preview card.",
        ai_chat_diag_intro: "Answer 4 short questions so I can account for weak spots. You can skip.",
        ai_chat_diag_skip: "Skip diagnostics", ai_chat_diag_done: "Weak spots noted.",
        ai_chat_diag_cancelled: "Diagnostics skipped — I will use my judgement.",
        ai_chat_status_key: "Checking the key…", ai_chat_status_model: "Model: {model}",
        ai_chat_generating: "Generating material…", ai_chat_validating: "Validating JSON…", ai_chat_done: "Done",
        ai_chat_error: "Could not complete", ai_chat_action_retry: "Retry", ai_chat_action_change_model: "Change model",
        ai_chat_action_key: "Open key settings", ai_chat_action_simplify: "Simplify request",
        ai_chat_action_add: "Add to course", ai_chat_action_regenerate: "Generate again",
        ai_chat_action_refine: "Change request", ai_chat_show_json: "Show JSON",
        ai_chat_preview: "Preview", ai_chat_preview_blocks: "Blocks", ai_chat_preview_questions: "Questions: {n}",
        ai_chat_preview_words: "Words: {n}", ai_chat_imported: "Added to the course.",
        ai_chat_custom_received: "Got your prompt — generating from it.",
        ai_chat_refine_hint: "Tell me what to change in the result…", ai_chat_refine_sent: "Refining the result…",
        ai_chat_json_invalid: "Could not recognise JSON for a lesson, story or vocabulary.",
        ai_chat_no_key: "A Gemini API key is required for generation.",
        ai_chat_model_ready: "Model ready: {model}"
      },
      da: {
        ai_chat_kicker: "AI-MENTOR / CHAT", ai_chat_new: "Ny chat", ai_chat_send: "Send",
        ai_chat_placeholder: "Skriv en anmodning…", ai_chat_hint: "Enter — send · Shift+Enter — ny linje",
        ai_chat_welcome: "Hej! Jeg kan bygge en lektion, historie eller ordforråd. Vælg et format, eller skriv hvad du har brug for.",
        ai_chat_welcome_hint: "Svar på et par spørgsmål, eller giv din egen prompt med det samme.",
        ai_chat_choose: "Hvad skal vi lave?",
        ai_chat_lesson: "Lektion", ai_chat_story: "Historie", ai_chat_vocab: "Ordforråd",
        ai_chat_auto: "Overrask mig", ai_chat_custom: "Jeg har en prompt", ai_chat_json: "Indsæt færdig JSON",
        ai_chat_diagnose: "Find mine svagheder",
        ai_chat_topic_question: "Hvad skal det handle om?", ai_chat_level_question: "Hvilket niveau?",
        ai_chat_blocks_question: "Hvilke blokke skal med?",
        ai_chat_blocks_all: "Alle blokke", ai_chat_blocks_ai: "Lad AI vælge", ai_chat_blocks_apply: "Anvend",
        ai_block_theory: "Teori", ai_block_reading: "Læsning", ai_block_dialogue: "Dialog", ai_block_quiz: "Quiz", ai_block_writing: "Skrivning",
        ai_chat_count_question: "Hvor mange ord?", ai_count_ten: "10 ord", ai_count_twenty: "20 ord", ai_count_thirty: "30 ord",
        ai_chat_length_question: "Hvor lang?", ai_length_short: "Kort", ai_length_medium: "Mellem", ai_length_long: "Lang",
        ai_skip: "Spring over / lad AI vælge",
        ai_chat_custom_prompt: "Skriv din prompt — jeg sender den som den er med JSON-systemskemaet.",
        ai_chat_json_prompt: "Indsæt færdig JSON. Gemini kaldes ikke — jeg validerer og viser et preview-kort.",
        ai_chat_diag_intro: "Svar på 4 korte spørgsmål, så tager jeg hensyn til svagheder. Du kan springe over.",
        ai_chat_diag_skip: "Spring diagnose over", ai_chat_diag_done: "Svagheder noteret.",
        ai_chat_diag_cancelled: "Diagnosen er sprunget over — jeg bruger min vurdering.",
        ai_chat_status_key: "Tjekker nøglen…", ai_chat_status_model: "Model: {model}",
        ai_chat_generating: "Genererer materiale…", ai_chat_validating: "Validerer JSON…", ai_chat_done: "Færdig",
        ai_chat_error: "Det lykkedes ikke", ai_chat_action_retry: "Prøv igen", ai_chat_action_change_model: "Skift model",
        ai_chat_action_key: "Åbn nøgleindstillinger", ai_chat_action_simplify: "Forenkl anmodning",
        ai_chat_action_add: "Føj til kurset", ai_chat_action_regenerate: "Generér igen",
        ai_chat_action_refine: "Ændr anmodning", ai_chat_show_json: "Vis JSON",
        ai_chat_preview: "Forhåndsvisning", ai_chat_preview_blocks: "Blokke", ai_chat_preview_questions: "Spørgsmål: {n}",
        ai_chat_preview_words: "Ord: {n}", ai_chat_imported: "Føjet til kurset.",
        ai_chat_custom_received: "Prompt modtaget — genererer ud fra den.",
        ai_chat_refine_hint: "Fortæl hvad der skal ændres…", ai_chat_refine_sent: "Forfiner resultatet…",
        ai_chat_json_invalid: "Kunne ikke genkende JSON til en lektion, historie eller ordforråd.",
        ai_chat_no_key: "Der kræves en Gemini API-nøgle for at generere.",
        ai_chat_model_ready: "Model klar: {model}"
      },
      tr: {
        ai_chat_kicker: "AI MENTOR / SOHBET", ai_chat_new: "Yeni sohbet", ai_chat_send: "Gönder",
        ai_chat_placeholder: "Bir istek yaz…", ai_chat_hint: "Enter — gönder · Shift+Enter — yeni satır",
        ai_chat_welcome: "Merhaba! Ders, hikâye veya kelime seti hazırlayabilirim. Bir format seç ya da ihtiyacını yaz.",
        ai_chat_welcome_hint: "Birkaç soruyu yanıtla veya doğrudan kendi istemini ver.",
        ai_chat_choose: "Ne oluşturalım?",
        ai_chat_lesson: "Ders", ai_chat_story: "Hikâye", ai_chat_vocab: "Kelime",
        ai_chat_auto: "Sen karar ver", ai_chat_custom: "İstemim var", ai_chat_json: "Hazır JSON yapıştır",
        ai_chat_diagnose: "Zayıf noktalarımı bul",
        ai_chat_topic_question: "Ne hakkında olsun?", ai_chat_level_question: "Hangi seviye?",
        ai_chat_blocks_question: "Hangi bloklar olsun?",
        ai_chat_blocks_all: "Tüm bloklar", ai_chat_blocks_ai: "AI karar versin", ai_chat_blocks_apply: "Uygula",
        ai_block_theory: "Teori", ai_block_reading: "Okuma", ai_block_dialogue: "Diyalog", ai_block_quiz: "Test", ai_block_writing: "Yazma",
        ai_chat_count_question: "Kaç kelime?", ai_count_ten: "10 kelime", ai_count_twenty: "20 kelime", ai_count_thirty: "30 kelime",
        ai_chat_length_question: "Ne kadar uzun?", ai_length_short: "Kısa", ai_length_medium: "Orta", ai_length_long: "Uzun",
        ai_skip: "Atla / AI karar versin",
        ai_chat_custom_prompt: "İstemini yaz — JSON sistem şemasıyla olduğu gibi göndereceğim.",
        ai_chat_json_prompt: "Hazır JSON yapıştır. Gemini çağrılmaz — doğrular ve önizleme kartı gösteririm.",
        ai_chat_diag_intro: "4 kısa soruyu yanıtla, zayıf noktaları dikkate alayım. Atlayabilirsin.",
        ai_chat_diag_skip: "Teşhisi atla", ai_chat_diag_done: "Zayıf noktalar not edildi.",
        ai_chat_diag_cancelled: "Teşhis atlandı — kendi kararımı kullanacağım.",
        ai_chat_status_key: "Anahtar kontrol ediliyor…", ai_chat_status_model: "Model: {model}",
        ai_chat_generating: "Materyal üretiliyor…", ai_chat_validating: "JSON doğrulanıyor…", ai_chat_done: "Tamam",
        ai_chat_error: "Tamamlanamadı", ai_chat_action_retry: "Tekrar dene", ai_chat_action_change_model: "Modeli değiştir",
        ai_chat_action_key: "Anahtar ayarlarını aç", ai_chat_action_simplify: "İsteği basitleştir",
        ai_chat_action_add: "Kursa ekle", ai_chat_action_regenerate: "Yeniden üret",
        ai_chat_action_refine: "İsteği değiştir", ai_chat_show_json: "JSON'u göster",
        ai_chat_preview: "Önizleme", ai_chat_preview_blocks: "Bloklar", ai_chat_preview_questions: "Soru: {n}",
        ai_chat_preview_words: "Kelime: {n}", ai_chat_imported: "Kursa eklendi.",
        ai_chat_custom_received: "İstem alındı — ona göre üretiyorum.",
        ai_chat_refine_hint: "Sonuçta neyi değiştireceğini yaz…", ai_chat_refine_sent: "Sonuç iyileştiriliyor…",
        ai_chat_json_invalid: "Ders, hikâye veya kelime için JSON tanınamadı.",
        ai_chat_no_key: "Üretim için Gemini API anahtarı gerekli.",
        ai_chat_model_ready: "Model hazır: {model}"
      }
    };
    Object.entries(D3_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const D4_UI_TRANSLATIONS = {
      ru: {
        ai_course_label: "Курс AI Studio", ai_course_missing: "Курс «{course}» больше недоступен. Выбери другой.",
        ai_course_no_active: "Нет активных курсов. Создай или разблокируй курс.",
        ai_chats_title: "Чаты", ai_chats_empty: "У этого курса пока нет чатов.",
        ai_chats_delete_all: "Удалить все чаты курса", ai_chats_delete_all_title: "Удалить все чаты?",
        ai_chats_delete_all_message: "Все чаты курса «{course}» будут удалены. Это действие нельзя отменить.",
        ai_chat_rename: "Переименовать", ai_chat_delete: "Удалить чат", ai_chat_delete_title: "Удалить чат?",
        ai_chat_delete_message: "Чат «{title}» будет удалён.",
        ai_chat_chat_limit: "Достигнут лимит: 30 чатов на курс.",
        ai_chat_message_limit: "В чате хранится не больше 60 сообщений. Старые сообщения будут удалены.",
        ai_chat_storage_error: "Не удалось сохранить чат в браузере. Проверь доступ к localStorage.",
        ai_chat_untitled: "Без названия", ai_chat_course: "Курс: {course}",
        ai_chat_imported_course: "Добавлено в курс «{course}».",
        ai_chat_rename_placeholder: "Название чата",
        ai_chat_cancel: "Отмена", ai_chat_save: "Сохранить"
      },
      en: {
        ai_course_label: "AI Studio course", ai_course_missing: "Course “{course}” is no longer available. Choose another.",
        ai_course_no_active: "No active courses. Create or unarchive a course.",
        ai_chats_title: "Chats", ai_chats_empty: "No chats for this course yet.",
        ai_chats_delete_all: "Delete all chats for this course", ai_chats_delete_all_title: "Delete all chats?",
        ai_chats_delete_all_message: "All chats for “{course}” will be deleted. This cannot be undone.",
        ai_chat_rename: "Rename", ai_chat_delete: "Delete chat", ai_chat_delete_title: "Delete chat?",
        ai_chat_delete_message: "Chat “{title}” will be deleted.",
        ai_chat_chat_limit: "Limit reached: 30 chats per course.",
        ai_chat_message_limit: "A chat stores up to 60 messages. Older messages will be removed.",
        ai_chat_storage_error: "Could not save the chat in this browser. Check localStorage access.",
        ai_chat_untitled: "Untitled", ai_chat_course: "Course: {course}",
        ai_chat_imported_course: "Added to “{course}”.",
        ai_chat_rename_placeholder: "Chat title",
        ai_chat_cancel: "Cancel", ai_chat_save: "Save"
      },
      da: {
        ai_course_label: "AI Studio-kursus", ai_course_missing: "Kurset “{course}” er ikke længere tilgængeligt. Vælg et andet.",
        ai_course_no_active: "Ingen aktive kurser. Opret eller lås et kursus op.",
        ai_chats_title: "Chats", ai_chats_empty: "Dette kursus har endnu ingen chats.",
        ai_chats_delete_all: "Slet alle chats for kurset", ai_chats_delete_all_title: "Slet alle chats?",
        ai_chats_delete_all_message: "Alle chats for “{course}” slettes. Det kan ikke fortrydes.",
        ai_chat_rename: "Omdøb", ai_chat_delete: "Slet chat", ai_chat_delete_title: "Slet chat?",
        ai_chat_delete_message: "Chatten “{title}” slettes.",
        ai_chat_chat_limit: "Grænsen er nået: 30 chats pr. kursus.",
        ai_chat_message_limit: "En chat gemmer højst 60 beskeder. Ældre beskeder fjernes.",
        ai_chat_storage_error: "Chatten kunne ikke gemmes i browseren. Tjek localStorage-adgang.",
        ai_chat_untitled: "Uden navn", ai_chat_course: "Kursus: {course}",
        ai_chat_imported_course: "Føjet til “{course}”.",
        ai_chat_rename_placeholder: "Chattens navn",
        ai_chat_cancel: "Annuller", ai_chat_save: "Gem"
      },
      tr: {
        ai_course_label: "AI Studio kursu", ai_course_missing: "“{course}” kursu artık kullanılamıyor. Başka bir kurs seç.",
        ai_course_no_active: "Etkin kurs yok. Bir kurs oluştur veya arşivden çıkar.",
        ai_chats_title: "Sohbetler", ai_chats_empty: "Bu kurs için henüz sohbet yok.",
        ai_chats_delete_all: "Kursun tüm sohbetlerini sil", ai_chats_delete_all_title: "Tüm sohbetler silinsin mi?",
        ai_chats_delete_all_message: "“{course}” kursunun tüm sohbetleri silinecek. Bu geri alınamaz.",
        ai_chat_rename: "Yeniden adlandır", ai_chat_delete: "Sohbeti sil", ai_chat_delete_title: "Sohbet silinsin mi?",
        ai_chat_delete_message: "“{title}” sohbeti silinecek.",
        ai_chat_chat_limit: "Sınıra ulaşıldı: kurs başına 30 sohbet.",
        ai_chat_message_limit: "Bir sohbet en fazla 60 mesaj saklar. Eski mesajlar kaldırılır.",
        ai_chat_storage_error: "Sohbet tarayıcıya kaydedilemedi. localStorage erişimini kontrol et.",
        ai_chat_untitled: "Adsız", ai_chat_course: "Kurs: {course}",
        ai_chat_imported_course: "“{course}” kursuna eklendi.",
        ai_chat_rename_placeholder: "Sohbet adı",
        ai_chat_cancel: "İptal", ai_chat_save: "Kaydet"
      }
    };
    Object.entries(D4_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const D5_UI_TRANSLATIONS = {
      ru: {
        ai_provider_title: "ИИ-провайдер (необязательно)", ai_provider_hint: "Основной и резервный сервис для генерации и ИИ-Разбора. Без ключа приложение тоже работает: уроки, истории и словарь доступны.",
        ai_provider_primary: "Основной", ai_provider_backup: "Резервный", ai_provider_none: "Не использовать",
        ai_provider_none_hint: "ИИ выключен. Выбери провайдера, чтобы включить ИИ-Разбор и генерацию.",
        ai_provider_backup_none_hint: "Резерв не выбран. Если основной провайдер не ответит, просто повтори позже.",
        ai_provider_choose: "Выбери провайдера", ai_provider_key: "API-ключ", ai_provider_key_placeholder: "Вставь API-ключ",
        ai_provider_model: "Модель", ai_provider_model_placeholder: "Имя модели",
        ai_provider_base_url: "Базовый URL", ai_provider_refresh_models: "Обновить список моделей",
        ai_provider_test: "Проверить", ai_provider_testing: "Проверяю провайдера…",
        ai_provider_works: "Провайдер отвечает · {model}", ai_provider_failed: "Провайдер не ответил.",
        ai_provider_models_loaded: "Моделей найдено: {count}.", ai_provider_models_unsupported: "Список моделей недоступен. Введи имя вручную.",
        ai_provider_manual_model: "Можно ввести имя модели вручную.", ai_provider_key_note: "Ключ хранится только в этом браузере и не отправляется в облако.",
        ai_provider_make_primary: "Сделать основной", ai_provider_saved: "Настройки провайдера сохранены.",
        ai_provider_status: "{provider} · {model}", ai_provider_route: "Маршрут: {route}",
        ai_provider_fallback: "Основной провайдер не ответил. Ответил: {provider} · {model}.",
        ai_provider_answered: "Ответил: {provider} · {model}.", ai_provider_primary_saved: "Основной провайдер: {provider} · {model}.",
        ai_provider_missing_key: "Для выбранного провайдера не указан API-ключ.",
        ai_provider_missing_model: "Укажи модель для выбранного провайдера.",
        ai_provider_models_manual_hint: "Если сервис не отдаёт список, введи имя модели вручную.",
        ai_provider_cors_hint: "Выбери провайдера, который разрешает браузерные запросы, или используй прокси.",
        provider_gemini: "Google Gemini", provider_openai: "OpenAI", provider_openrouter: "OpenRouter",
        provider_groq: "Groq", provider_mistral: "Mistral", provider_deepseek: "DeepSeek",
        provider_anthropic: "Anthropic", provider_custom: "Свой адрес",
        ai_retry_overload: "перегружен", ai_retry_rate: "лимит запросов", ai_retry_network: "сетевой сбой",
        ai_retry_timeout: "таймаут", ai_retry_message: "{provider} · {model}: {reason}. Повтор {attempt}/{max} через {seconds} с…",
        ai_retry_cancel: "Отмена", ai_retry_cancelled: "Ожидание отменено.",
        ai_chat_status_provider: "{provider} · {model}", ai_chat_cancelled: "Генерация отменена.",
        ai_error_auth: "Неверный API-ключ.", ai_error_permission: "Нет прав доступа к провайдеру или модели.",
        ai_error_balance: "Закончился баланс или квота провайдера.", ai_error_rate: "Превышен лимит запросов провайдера.",
        ai_error_overload: "Провайдер перегружен или временно недоступен.", ai_error_timeout: "Провайдер не ответил вовремя.",
        ai_error_network: "Нет сети или провайдер недоступен.",
        ai_error_cors: "Этот сервис не принимает запросы из браузера. Выбери другого провайдера.",
        ai_error_model: "Модель недоступна. Выбери другую.", ai_error_bad_request: "Провайдер отклонил запрос.",
        ai_error_missing_key: "Не указан API-ключ провайдера.", ai_error_aborted: "Запрос отменён.",
        ai_error_generic: "Ошибка ИИ-провайдера. Попробуй ещё раз.", ai_error_technical: "Техническая деталь",
        ai_analysis_meta: "Ответил: {provider} · {model}", ai_analysis_cancel: "Отмена",
        ai_analysis_cancelled: "ИИ-Разбор отменён.", ai_analysis_provider: "Провайдер: {provider} · {model}",
        ai_make_primary_done: "Сделано основным: {provider} · {model}."
      },
      en: {
        ai_provider_title: "AI provider (optional)", ai_provider_hint: "Primary and backup services for generation and AI explain. Without a key the app still works: lessons, stories and vocabulary stay available.",
        ai_provider_primary: "Primary", ai_provider_backup: "Backup", ai_provider_none: "Do not use",
        ai_provider_none_hint: "AI is off. Pick a provider to enable AI explain and generation.",
        ai_provider_backup_none_hint: "No backup provider. If the primary one fails, just retry later.",
        ai_provider_choose: "Choose a provider", ai_provider_key: "API key", ai_provider_key_placeholder: "Paste an API key",
        ai_provider_model: "Model", ai_provider_model_placeholder: "Model name",
        ai_provider_base_url: "Base URL", ai_provider_refresh_models: "Refresh model list",
        ai_provider_test: "Test", ai_provider_testing: "Testing provider…",
        ai_provider_works: "Provider responds · {model}", ai_provider_failed: "Provider did not respond.",
        ai_provider_models_loaded: "Models found: {count}.", ai_provider_models_unsupported: "Model list is unavailable. Enter the name manually.",
        ai_provider_manual_model: "You can enter the model name manually.", ai_provider_key_note: "The key is stored only in this browser and is never sent to the cloud.",
        ai_provider_make_primary: "Make primary", ai_provider_saved: "Provider settings saved.",
        ai_provider_status: "{provider} · {model}", ai_provider_route: "Route: {route}",
        ai_provider_fallback: "The primary provider did not answer. Answered: {provider} · {model}.",
        ai_provider_answered: "Answered by: {provider} · {model}.", ai_provider_primary_saved: "Primary provider: {provider} · {model}.",
        ai_provider_missing_key: "No API key for the selected provider.",
        ai_provider_missing_model: "Specify a model for the selected provider.",
        ai_provider_models_manual_hint: "If the service does not expose a list, enter the model name manually.",
        ai_provider_cors_hint: "Choose a provider that allows browser requests, or use a proxy.",
        provider_gemini: "Google Gemini", provider_openai: "OpenAI", provider_openrouter: "OpenRouter",
        provider_groq: "Groq", provider_mistral: "Mistral", provider_deepseek: "DeepSeek",
        provider_anthropic: "Anthropic", provider_custom: "Custom URL",
        ai_retry_overload: "overloaded", ai_retry_rate: "rate limited", ai_retry_network: "network failure",
        ai_retry_timeout: "timeout", ai_retry_message: "{provider} · {model}: {reason}. Retry {attempt}/{max} in {seconds}s…",
        ai_retry_cancel: "Cancel", ai_retry_cancelled: "Wait cancelled.",
        ai_chat_status_provider: "{provider} · {model}", ai_chat_cancelled: "Generation cancelled.",
        ai_error_auth: "Invalid API key.", ai_error_permission: "No access to the provider or model.",
        ai_error_balance: "The provider balance or quota is exhausted.", ai_error_rate: "Provider rate limit exceeded.",
        ai_error_overload: "The provider is overloaded or temporarily unavailable.", ai_error_timeout: "The provider did not respond in time.",
        ai_error_network: "No network or the provider is unavailable.",
        ai_error_cors: "This service does not accept browser requests. Choose another provider.",
        ai_error_model: "The model is unavailable. Choose another.", ai_error_bad_request: "The provider rejected the request.",
        ai_error_missing_key: "No provider API key configured.", ai_error_aborted: "Request cancelled.",
        ai_error_generic: "AI provider error. Please try again.", ai_error_technical: "Technical detail",
        ai_analysis_meta: "Answered by: {provider} · {model}", ai_analysis_cancel: "Cancel",
        ai_analysis_cancelled: "AI explain cancelled.", ai_analysis_provider: "Provider: {provider} · {model}",
        ai_make_primary_done: "Made primary: {provider} · {model}."
      },
      da: {
        ai_provider_title: "AI-udbyder (valgfrit)", ai_provider_hint: "Primær og reserveudbyder til generering og AI-forklaring. Uden nøgle virker appen stadig: lektioner, historier og ordforråd er tilgængelige.",
        ai_provider_primary: "Primær", ai_provider_backup: "Reserve", ai_provider_none: "Brug ikke",
        ai_provider_none_hint: "AI er slået fra. Vælg en udbyder for at aktivere AI-forklaring og generering.",
        ai_provider_backup_none_hint: "Ingen reserveudbyder. Hvis den primære fejler, så prøv igen senere.",
        ai_provider_choose: "Vælg en udbyder", ai_provider_key: "API-nøgle", ai_provider_key_placeholder: "Indsæt en API-nøgle",
        ai_provider_model: "Model", ai_provider_model_placeholder: "Modelnavn",
        ai_provider_base_url: "Basis-URL", ai_provider_refresh_models: "Opdater modelliste",
        ai_provider_test: "Test", ai_provider_testing: "Tester udbyder…",
        ai_provider_works: "Udbyderen svarer · {model}", ai_provider_failed: "Udbyderen svarede ikke.",
        ai_provider_models_loaded: "Modeller fundet: {count}.", ai_provider_models_unsupported: "Modellisten er utilgængelig. Skriv navnet manuelt.",
        ai_provider_manual_model: "Du kan skrive modelnavnet manuelt.", ai_provider_key_note: "Nøglen gemmes kun i denne browser og sendes aldrig til skyen.",
        ai_provider_make_primary: "Gør primær", ai_provider_saved: "Udbyderindstillinger gemt.",
        ai_provider_status: "{provider} · {model}", ai_provider_route: "Rute: {route}",
        ai_provider_fallback: "Den primære udbyder svarede ikke. Svarede: {provider} · {model}.",
        ai_provider_answered: "Svarede: {provider} · {model}.", ai_provider_primary_saved: "Primær udbyder: {provider} · {model}.",
        ai_provider_missing_key: "Der mangler en API-nøgle til den valgte udbyder.",
        ai_provider_missing_model: "Angiv en model til den valgte udbyder.",
        ai_provider_models_manual_hint: "Hvis tjenesten ikke viser en liste, skal du skrive modelnavnet manuelt.",
        ai_provider_cors_hint: "Vælg en udbyder, der tillader browseranmodninger, eller brug en proxy.",
        provider_gemini: "Google Gemini", provider_openai: "OpenAI", provider_openrouter: "OpenRouter",
        provider_groq: "Groq", provider_mistral: "Mistral", provider_deepseek: "DeepSeek",
        provider_anthropic: "Anthropic", provider_custom: "Egen URL",
        ai_retry_overload: "overbelastet", ai_retry_rate: "anmodningsgrænse", ai_retry_network: "netværksfejl",
        ai_retry_timeout: "timeout", ai_retry_message: "{provider} · {model}: {reason}. Forsøg {attempt}/{max} om {seconds} s…",
        ai_retry_cancel: "Annuller", ai_retry_cancelled: "Ventningen blev annulleret.",
        ai_chat_status_provider: "{provider} · {model}", ai_chat_cancelled: "Genereringen blev annulleret.",
        ai_error_auth: "Ugyldig API-nøgle.", ai_error_permission: "Ingen adgang til udbyderen eller modellen.",
        ai_error_balance: "Udbyderens saldo eller kvote er opbrugt.", ai_error_rate: "Udbyderens anmodningsgrænse er nået.",
        ai_error_overload: "Udbyderen er overbelastet eller midlertidigt utilgængelig.", ai_error_timeout: "Udbyderen svarede ikke i tide.",
        ai_error_network: "Intet netværk eller udbyderen er utilgængelig.",
        ai_error_cors: "Denne tjeneste accepterer ikke browseranmodninger. Vælg en anden udbyder.",
        ai_error_model: "Modellen er utilgængelig. Vælg en anden.", ai_error_bad_request: "Udbyderen afviste anmodningen.",
        ai_error_missing_key: "Der er ingen API-nøgle til udbyderen.", ai_error_aborted: "Anmodningen blev annulleret.",
        ai_error_generic: "AI-udbyderfejl. Prøv igen.", ai_error_technical: "Teknisk detalje",
        ai_analysis_meta: "Svarede: {provider} · {model}", ai_analysis_cancel: "Annuller",
        ai_analysis_cancelled: "AI-forklaringen blev annulleret.", ai_analysis_provider: "Udbyder: {provider} · {model}",
        ai_make_primary_done: "Gjort primær: {provider} · {model}."
      },
      tr: {
        ai_provider_title: "AI sağlayıcısı (isteğe bağlı)", ai_provider_hint: "Üretim ve AI açıklaması için birincil ve yedek servis. Anahtar olmadan da uygulama çalışır: dersler, hikâyeler ve sözlük kullanılabilir.",
        ai_provider_primary: "Birincil", ai_provider_backup: "Yedek", ai_provider_none: "Kullanma",
        ai_provider_none_hint: "AI kapalı. AI açıklaması ve üretimi için bir sağlayıcı seç.",
        ai_provider_backup_none_hint: "Yedek sağlayıcı yok. Birincil sağlayıcı yanıt vermezse daha sonra tekrar dene.",
        ai_provider_choose: "Bir sağlayıcı seç", ai_provider_key: "API anahtarı", ai_provider_key_placeholder: "API anahtarı yapıştır",
        ai_provider_model: "Model", ai_provider_model_placeholder: "Model adı",
        ai_provider_base_url: "Temel URL", ai_provider_refresh_models: "Model listesini yenile",
        ai_provider_test: "Test et", ai_provider_testing: "Sağlayıcı test ediliyor…",
        ai_provider_works: "Sağlayıcı yanıt veriyor · {model}", ai_provider_failed: "Sağlayıcı yanıt vermedi.",
        ai_provider_models_loaded: "Bulunan model: {count}.", ai_provider_models_unsupported: "Model listesi kullanılamıyor. Adı elle gir.",
        ai_provider_manual_model: "Model adını elle girebilirsin.", ai_provider_key_note: "Anahtar yalnızca bu tarayıcıda saklanır ve buluta gönderilmez.",
        ai_provider_make_primary: "Birincil yap", ai_provider_saved: "Sağlayıcı ayarları kaydedildi.",
        ai_provider_status: "{provider} · {model}", ai_provider_route: "Rota: {route}",
        ai_provider_fallback: "Birincil sağlayıcı yanıt vermedi. Yanıtlayan: {provider} · {model}.",
        ai_provider_answered: "Yanıtlayan: {provider} · {model}.", ai_provider_primary_saved: "Birincil sağlayıcı: {provider} · {model}.",
        ai_provider_missing_key: "Seçilen sağlayıcı için API anahtarı yok.",
        ai_provider_missing_model: "Seçilen sağlayıcı için bir model belirt.",
        ai_provider_models_manual_hint: "Servis liste sunmuyorsa model adını elle gir.",
        ai_provider_cors_hint: "Tarayıcı isteklerine izin veren bir sağlayıcı seç veya proxy kullan.",
        provider_gemini: "Google Gemini", provider_openai: "OpenAI", provider_openrouter: "OpenRouter",
        provider_groq: "Groq", provider_mistral: "Mistral", provider_deepseek: "DeepSeek",
        provider_anthropic: "Anthropic", provider_custom: "Özel URL",
        ai_retry_overload: "aşırı yüklü", ai_retry_rate: "istek sınırı", ai_retry_network: "ağ hatası",
        ai_retry_timeout: "zaman aşımı", ai_retry_message: "{provider} · {model}: {reason}. {attempt}/{max} tekrar, {seconds} sn sonra…",
        ai_retry_cancel: "İptal", ai_retry_cancelled: "Bekleme iptal edildi.",
        ai_chat_status_provider: "{provider} · {model}", ai_chat_cancelled: "Üretim iptal edildi.",
        ai_error_auth: "Geçersiz API anahtarı.", ai_error_permission: "Sağlayıcıya veya modele erişim yok.",
        ai_error_balance: "Sağlayıcı bakiyesi veya kotası tükendi.", ai_error_rate: "Sağlayıcı istek sınırı aşıldı.",
        ai_error_overload: "Sağlayıcı aşırı yüklü veya geçici olarak kullanılamıyor.", ai_error_timeout: "Sağlayıcı zamanında yanıt vermedi.",
        ai_error_network: "Ağ yok veya sağlayıcı kullanılamıyor.",
        ai_error_cors: "Bu servis tarayıcı isteklerini kabul etmiyor. Başka bir sağlayıcı seç.",
        ai_error_model: "Model kullanılamıyor. Başka bir model seç.", ai_error_bad_request: "Sağlayıcı isteği reddetti.",
        ai_error_missing_key: "Sağlayıcı API anahtarı yok.", ai_error_aborted: "İstek iptal edildi.",
        ai_error_generic: "AI sağlayıcı hatası. Tekrar dene.", ai_error_technical: "Teknik ayrıntı",
        ai_analysis_meta: "Yanıtlayan: {provider} · {model}", ai_analysis_cancel: "İptal",
        ai_analysis_cancelled: "AI açıklaması iptal edildi.", ai_analysis_provider: "Sağlayıcı: {provider} · {model}",
        ai_make_primary_done: "Birincil yapıldı: {provider} · {model}."
      }
    };
    Object.entries(D5_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const D6_UI_TRANSLATIONS = {
      ru: {
        vocab_speak_word: "Прослушать слово «{word}»",
        vocab_speak_stop: "Остановить озвучку «{word}»",
        vocab_no_voice: "Для языка «{language}» на этом устройстве нет голоса.",
        vocab_no_voice_hint: "Windows: Параметры → Время и язык → Речь; Android: Настройки → Синтез речи; iOS: Настройки → Универсальный доступ → Речь."
      },
      en: {
        vocab_speak_word: "Listen to “{word}”",
        vocab_speak_stop: "Stop pronunciation of “{word}”",
        vocab_no_voice: "There is no voice for “{language}” on this device.",
        vocab_no_voice_hint: "Windows: Settings → Time & language → Speech; Android: Settings → Text-to-speech; iOS: Settings → Accessibility → Spoken Content."
      },
      da: {
        vocab_speak_word: "Lyt til “{word}”",
        vocab_speak_stop: "Stop udtalen af “{word}”",
        vocab_no_voice: "Der er ingen stemme til “{language}” på denne enhed.",
        vocab_no_voice_hint: "Windows: Indstillinger → Tid og sprog → Tale; Android: Indstillinger → Tekst til tale; iOS: Indstillinger → Tilgængelighed → Talt indhold."
      },
      tr: {
        vocab_speak_word: "“{word}” kelimesini dinle",
        vocab_speak_stop: "“{word}” telaffuzunu durdur",
        vocab_no_voice: "Bu cihazda “{language}” için ses yok.",
        vocab_no_voice_hint: "Windows: Ayarlar → Saat ve dil → Konuşma; Android: Ayarlar → Metin okuma; iOS: Ayarlar → Erişilebilirlik → Konuşulan İçerik."
      }
    };
    Object.entries(D6_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E2_UI_TRANSLATIONS = {
      ru: { ai_selection_actions: "Действия с выделением", ai_selection_copy: "Копировать", ai_selection_copied: "Скопировано", ai_selection_copy_failed: "Не удалось скопировать" },
      en: { ai_selection_actions: "Selection actions", ai_selection_copy: "Copy", ai_selection_copied: "Copied", ai_selection_copy_failed: "Could not copy" },
      da: { ai_selection_actions: "Handlinger for markering", ai_selection_copy: "Kopiér", ai_selection_copied: "Kopieret", ai_selection_copy_failed: "Kunne ikke kopiere" },
      tr: { ai_selection_actions: "Seçim eylemleri", ai_selection_copy: "Kopyala", ai_selection_copied: "Kopyalandı", ai_selection_copy_failed: "Kopyalanamadı" }
    };
    Object.entries(E2_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E3_UI_TRANSLATIONS = {
      ru: {
        vocab_check: "Проверить словарь", vocab_duplicates_title: "Проверка словаря", vocab_duplicates_summary: "Найдено групп: {groups} · слов: {words}",
        vocab_duplicates_empty: "Дубликатов нет.", vocab_merge_all: "Объединить все", vocab_merge: "Объединить",
        vocab_merge_undo: "Объединено групп: {groups}. Слов удалено: {removed}.", vocab_merge_undone: "Изменения отменены",
        vocab_merged: "Слово объединено.", vocab_word_invalid: "Слово должно содержать буквы или цифры.",
        vocab_word_and_translation_required: "Слово и перевод не могут быть пустыми.", vocab_word_updated: "Слово обновлено.",
        vocab_other_translations: "Другие переводы", vocab_invalid_skipped: "Отклонено слов: {n}", vocab_before: "До", vocab_after: "После", vocab_box: "Бокс {n}", vocab_undo: "Отменить"
      },
      en: {
        vocab_check: "Check vocabulary", vocab_duplicates_title: "Vocabulary check", vocab_duplicates_summary: "Groups found: {groups} · words: {words}",
        vocab_duplicates_empty: "No duplicates.", vocab_merge_all: "Merge all", vocab_merge: "Merge",
        vocab_merge_undo: "Merged groups: {groups}. Removed words: {removed}.", vocab_merge_undone: "Changes undone",
        vocab_merged: "Word merged.", vocab_word_invalid: "A word must contain letters or digits.",
        vocab_word_and_translation_required: "Word and translation cannot be empty.", vocab_word_updated: "Word updated.",
        vocab_other_translations: "Other translations", vocab_invalid_skipped: "Words rejected: {n}", vocab_before: "Before", vocab_after: "After", vocab_box: "Box {n}", vocab_undo: "Undo"
      },
      da: {
        vocab_check: "Kontrollér ordforråd", vocab_duplicates_title: "Ordkontrol", vocab_duplicates_summary: "Fundne grupper: {groups} · ord: {words}",
        vocab_duplicates_empty: "Ingen dubletter.", vocab_merge_all: "Flet alle", vocab_merge: "Flet",
        vocab_merge_undo: "Flettede grupper: {groups}. Fjernede ord: {removed}.", vocab_merge_undone: "Ændringer fortrydt",
        vocab_merged: "Ordet er flettet.", vocab_word_invalid: "Et ord skal indeholde bogstaver eller tal.",
        vocab_word_and_translation_required: "Ord og oversættelse må ikke være tomme.", vocab_word_updated: "Ordet er opdateret.",
        vocab_other_translations: "Andre oversættelser", vocab_invalid_skipped: "Afviste ord: {n}", vocab_before: "Før", vocab_after: "Efter", vocab_box: "Boks {n}", vocab_undo: "Fortryd"
      },
      tr: {
        vocab_check: "Kelimeyi kontrol et", vocab_duplicates_title: "Kelime kontrolü", vocab_duplicates_summary: "Bulunan gruplar: {groups} · kelime: {words}",
        vocab_duplicates_empty: "Kopya yok.", vocab_merge_all: "Tümünü birleştir", vocab_merge: "Birleştir",
        vocab_merge_undo: "Birleştirilen gruplar: {groups}. Kaldırılan kelimeler: {removed}.", vocab_merge_undone: "Değişiklikler geri alındı",
        vocab_merged: "Kelime birleştirildi.", vocab_word_invalid: "Kelime harf veya rakam içermelidir.",
        vocab_word_and_translation_required: "Kelime ve çeviri boş olamaz.", vocab_word_updated: "Kelime güncellendi.",
        vocab_other_translations: "Diğer çeviriler", vocab_invalid_skipped: "Reddedilen kelimeler: {n}", vocab_before: "Önce", vocab_after: "Sonra", vocab_box: "Kutu {n}", vocab_undo: "Geri al"
      }
    };
    Object.entries(E3_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E4_UI_TRANSLATIONS = {
      ru: {
        builder_create_lesson: "Создать урок", builder_create_title: "Новый урок", builder_create_subtitle: "Выбери способ создания урока.",
        builder_create_ai: "С помощью ИИ", builder_create_manual: "Вручную (Конструктор)", builder_create_import: "Импорт JSON",
        builder_create_ai_hint: "AI Studio откроется с текущим курсом и типом «Урок».",
        builder_create_manual_hint: "Дружелюбные формы без JSON.", builder_create_import_hint: "Старое окно импорта и шаблоны.",
        builder_draft_title: "Найден черновик", builder_draft_summary: "Последнее изменение: {time}",
        builder_draft_continue: "Продолжить черновик", builder_draft_restart: "Начать заново", builder_draft_saved: "Черновик сохранён",
        builder_draft_saving: "Сохраняю черновик…", builder_back: "Назад", builder_save: "Сохранить урок", builder_undo: "Отменить",
        builder_redo: "Повторить", builder_lesson_saved: "Урок создан", builder_lesson_updated: "Урок обновлён",
        builder_lesson_title: "Название урока", builder_level: "Уровень", builder_subtitle: "Подзаголовок",
        builder_module: "Модуль", builder_duration: "Длительность", builder_badge: "Бейдж",
        builder_blocks: "Блоки урока", builder_add_block: "Добавить блок", builder_no_blocks: "Пока нет блоков. Добавь первый.",
        builder_block_title: "Заголовок блока", builder_move_up: "Выше", builder_move_down: "Ниже",
        builder_duplicate: "Дублировать", builder_delete_block: "Удалить блок", builder_delete_block_title: "Удалить блок?",
        builder_delete_block_message: "Блок будет удалён из черновика.", builder_theory_content: "Объяснение",
        builder_rule_lines: "Строки правила", builder_rule_hint: "prompt | text | tone (cyan, emerald, red, muted) — по одной в строке",
        builder_tip: "Подсказка", builder_formulas: "Формулы", builder_formulas_hint: "label | structure | example | note — по одной в строке", builder_mistakes: "Ошибки", builder_mistakes_hint: "bad | good | why — по одной в строке", builder_grammar_notes: "Грамматические заметки", builder_notes_hint: "phrase | explanation — по одной в строке", builder_terminal_label: "Метка терминала", builder_intro: "Вступление",
        builder_reading_text: "Текст для чтения (HTML разрешён)", builder_reading_hint: "Rich-текст будет очищен при сохранении.",
        builder_word_count: "Метка объёма", builder_glossary_hint: "Подсказка глоссария", builder_dialogue_setting: "Место действия",
        builder_dialogue_date: "Дата / время", builder_participants: "Собеседники", builder_add_participant: "Добавить собеседника",
        builder_no_participants: "Сначала добавь хотя бы одного собеседника.", builder_participant_name: "Имя", builder_tone: "Тон",
        builder_messages: "Реплики", builder_add_message: "Добавить реплику", builder_message_from: "Кто говорит",
        builder_message_side: "Сторона", builder_side_left: "Слева (собеседник)", builder_side_right: "Справа (главный герой)",
        builder_message_text: "Текст реплики", builder_message_time: "Время", builder_quiz_questions: "Вопросы",
        builder_add_question: "Добавить вопрос", builder_question: "Вопрос", builder_options: "Варианты",
        builder_options_hint: "Один вариант в строке", builder_correct: "Правильный ответ", builder_explanation: "Объяснение",
        builder_practice_prompt: "Задание", builder_practice_brief: "Краткое ТЗ", builder_min_words: "Минимум слов",
        builder_max_words: "Максимум слов", builder_constraints: "Ограничения", builder_suggestions: "Фразы-стартеры",
        builder_checklist: "Чек-лист", builder_placeholder: "Placeholder", builder_lines_hint: "Один пункт в строке",
        builder_delete_participant_title: "Удалить собеседника?", builder_delete_participant_message: "Его реплики тоже будут удалены.",
        builder_edit_lesson: "Редактировать", builder_edit_confirm_title: "Открыть конструктор?",
        builder_edit_confirm_message: "Урок откроется в конструкторе. Изменения применятся только после сохранения.",
        builder_copy_json: "Скопировать JSON", builder_json_copied: "JSON скопирован", builder_json_copy_failed: "Не удалось скопировать JSON",
        builder_error_lesson_title: "Введи название урока.", builder_error_blocks: "Добавь хотя бы один блок.",
        builder_error_block_title: "Введи заголовок блока.", builder_error_content: "Добавь объяснение.",
        builder_error_reading: "Добавь текст для чтения.", builder_error_participants: "Добавь хотя бы одного собеседника.",
        builder_error_messages: "Добавь хотя бы одну реплику.", builder_error_message_from: "Выбери собеседника.",
        builder_error_message_text: "Введи текст реплики.", builder_error_quiz_question: "Введи вопрос.",
        builder_error_quiz_options: "Нужно минимум два варианта.", builder_error_quiz_correct: "Выбери правильный вариант.",
        builder_error_prompt: "Введи задание.", builder_validation: "Проверь выделенные поля."
      },
      en: {
        builder_create_lesson: "Create lesson", builder_create_title: "New lesson", builder_create_subtitle: "Choose how to create the lesson.",
        builder_create_ai: "With AI", builder_create_manual: "Manually (Builder)", builder_create_import: "Import JSON",
        builder_create_ai_hint: "AI Studio will open with the current course and the Lesson type.",
        builder_create_manual_hint: "Friendly forms, no JSON.", builder_create_import_hint: "The existing import window and templates.",
        builder_draft_title: "Draft found", builder_draft_summary: "Last changed: {time}",
        builder_draft_continue: "Continue draft", builder_draft_restart: "Start over", builder_draft_saved: "Draft saved",
        builder_draft_saving: "Saving draft…", builder_back: "Back", builder_save: "Save lesson", builder_undo: "Undo",
        builder_redo: "Redo", builder_lesson_saved: "Lesson created", builder_lesson_updated: "Lesson updated",
        builder_lesson_title: "Lesson title", builder_level: "Level", builder_subtitle: "Subtitle",
        builder_module: "Module", builder_duration: "Duration", builder_badge: "Badge",
        builder_blocks: "Lesson blocks", builder_add_block: "Add block", builder_no_blocks: "No blocks yet. Add the first one.",
        builder_block_title: "Block title", builder_move_up: "Up", builder_move_down: "Down",
        builder_duplicate: "Duplicate", builder_delete_block: "Delete block", builder_delete_block_title: "Delete block?",
        builder_delete_block_message: "The block will be removed from the draft.", builder_theory_content: "Explanation",
        builder_rule_lines: "Rule lines", builder_rule_hint: "prompt | text | tone (cyan, emerald, red, muted) — one per line",
        builder_tip: "Tip", builder_formulas: "Formulas", builder_formulas_hint: "label | structure | example | note — one per line", builder_mistakes: "Mistakes", builder_mistakes_hint: "bad | good | why — one per line", builder_grammar_notes: "Grammar notes", builder_notes_hint: "phrase | explanation — one per line", builder_terminal_label: "Terminal label", builder_intro: "Intro",
        builder_reading_text: "Reading text (HTML allowed)", builder_reading_hint: "Rich text will be sanitized on save.",
        builder_word_count: "Word count label", builder_glossary_hint: "Glossary hint", builder_dialogue_setting: "Setting",
        builder_dialogue_date: "Date / time", builder_participants: "Participants", builder_add_participant: "Add participant",
        builder_no_participants: "Add at least one participant first.", builder_participant_name: "Name", builder_tone: "Tone",
        builder_messages: "Messages", builder_add_message: "Add message", builder_message_from: "Speaker",
        builder_message_side: "Side", builder_side_left: "Left (other person)", builder_side_right: "Right (main character)",
        builder_message_text: "Message text", builder_message_time: "Time", builder_quiz_questions: "Questions",
        builder_add_question: "Add question", builder_question: "Question", builder_options: "Options",
        builder_options_hint: "One option per line", builder_correct: "Correct answer", builder_explanation: "Explanation",
        builder_practice_prompt: "Prompt", builder_practice_brief: "Brief", builder_min_words: "Minimum words",
        builder_max_words: "Maximum words", builder_constraints: "Constraints", builder_suggestions: "Sentence starters",
        builder_checklist: "Checklist", builder_placeholder: "Placeholder", builder_lines_hint: "One item per line",
        builder_delete_participant_title: "Delete participant?", builder_delete_participant_message: "Their messages will be removed too.",
        builder_edit_lesson: "Edit", builder_edit_confirm_title: "Open the builder?",
        builder_edit_confirm_message: "The lesson will open in the builder. Changes apply only after saving.",
        builder_copy_json: "Copy JSON", builder_json_copied: "JSON copied", builder_json_copy_failed: "Could not copy JSON",
        builder_error_lesson_title: "Enter a lesson title.", builder_error_blocks: "Add at least one block.",
        builder_error_block_title: "Enter a block title.", builder_error_content: "Add an explanation.",
        builder_error_reading: "Add reading text.", builder_error_participants: "Add at least one participant.",
        builder_error_messages: "Add at least one message.", builder_error_message_from: "Choose a participant.",
        builder_error_message_text: "Enter message text.", builder_error_quiz_question: "Enter a question.",
        builder_error_quiz_options: "At least two options are required.", builder_error_quiz_correct: "Choose the correct option.",
        builder_error_prompt: "Enter a prompt.", builder_validation: "Check the highlighted fields."
      },
      da: {
        builder_create_lesson: "Opret lektion", builder_create_title: "Ny lektion", builder_create_subtitle: "Vælg hvordan lektionen skal oprettes.",
        builder_create_ai: "Med AI", builder_create_manual: "Manuelt (Bygger)", builder_create_import: "Importér JSON",
        builder_create_ai_hint: "AI Studio åbner med det aktuelle kursus og typen Lektion.",
        builder_create_manual_hint: "Venlige formularer uden JSON.", builder_create_import_hint: "Det eksisterende importvindue og skabeloner.",
        builder_draft_title: "Kladde fundet", builder_draft_summary: "Sidst ændret: {time}",
        builder_draft_continue: "Fortsæt kladde", builder_draft_restart: "Start forfra", builder_draft_saved: "Kladde gemt",
        builder_draft_saving: "Gemmer kladde…", builder_back: "Tilbage", builder_save: "Gem lektion", builder_undo: "Fortryd",
        builder_redo: "Gentag", builder_lesson_saved: "Lektion oprettet", builder_lesson_updated: "Lektion opdateret",
        builder_lesson_title: "Lektionstitel", builder_level: "Niveau", builder_subtitle: "Undertitel",
        builder_module: "Modul", builder_duration: "Varighed", builder_badge: "Badge",
        builder_blocks: "Lektionsblokke", builder_add_block: "Tilføj blok", builder_no_blocks: "Ingen blokke endnu. Tilføj den første.",
        builder_block_title: "Bloktitel", builder_move_up: "Op", builder_move_down: "Ned",
        builder_duplicate: "Duplikér", builder_delete_block: "Slet blok", builder_delete_block_title: "Slet blok?",
        builder_delete_block_message: "Blokken fjernes fra kladden.", builder_theory_content: "Forklaring",
        builder_rule_lines: "Regellinjer", builder_rule_hint: "prompt | text | tone (cyan, emerald, red, muted) — én pr. linje",
        builder_tip: "Tip", builder_formulas: "Formler", builder_formulas_hint: "label | structure | example | note — én pr. linje", builder_mistakes: "Fejl", builder_mistakes_hint: "bad | good | why — én pr. linje", builder_grammar_notes: "Grammatiknoter", builder_notes_hint: "phrase | explanation — én pr. linje", builder_terminal_label: "Terminaletikette", builder_intro: "Intro",
        builder_reading_text: "Læsetekst (HTML tilladt)", builder_reading_hint: "Rich text renses ved gem.",
        builder_word_count: "Ordtællingsetikette", builder_glossary_hint: "Ordlistetip", builder_dialogue_setting: "Sted",
        builder_dialogue_date: "Dato / tid", builder_participants: "Deltagere", builder_add_participant: "Tilføj deltager",
        builder_no_participants: "Tilføj mindst én deltager først.", builder_participant_name: "Navn", builder_tone: "Tone",
        builder_messages: "Beskeder", builder_add_message: "Tilføj besked", builder_message_from: "Afsender",
        builder_message_side: "Side", builder_side_left: "Venstre (anden person)", builder_side_right: "Højre (hovedperson)",
        builder_message_text: "Beskedtekst", builder_message_time: "Tid", builder_quiz_questions: "Spørgsmål",
        builder_add_question: "Tilføj spørgsmål", builder_question: "Spørgsmål", builder_options: "Valgmuligheder",
        builder_options_hint: "Én valgmulighed pr. linje", builder_correct: "Korrekt svar", builder_explanation: "Forklaring",
        builder_practice_prompt: "Opgave", builder_practice_brief: "Kort briefing", builder_min_words: "Minimum ord",
        builder_max_words: "Maksimum ord", builder_constraints: "Begrænsninger", builder_suggestions: "Sætningsstartere",
        builder_checklist: "Tjekliste", builder_placeholder: "Placeholder", builder_lines_hint: "Ét punkt pr. linje",
        builder_delete_participant_title: "Slet deltager?", builder_delete_participant_message: "Deltagerens beskeder fjernes også.",
        builder_edit_lesson: "Rediger", builder_edit_confirm_title: "Åbn byggeren?",
        builder_edit_confirm_message: "Lektionen åbnes i byggeren. Ændringer anvendes først efter gem.",
        builder_copy_json: "Kopiér JSON", builder_json_copied: "JSON kopieret", builder_json_copy_failed: "Kunne ikke kopiere JSON",
        builder_error_lesson_title: "Indtast en lektionstitel.", builder_error_blocks: "Tilføj mindst én blok.",
        builder_error_block_title: "Indtast en bloktitel.", builder_error_content: "Tilføj en forklaring.",
        builder_error_reading: "Tilføj læsetekst.", builder_error_participants: "Tilføj mindst én deltager.",
        builder_error_messages: "Tilføj mindst én besked.", builder_error_message_from: "Vælg en deltager.",
        builder_error_message_text: "Indtast beskedtekst.", builder_error_quiz_question: "Indtast et spørgsmål.",
        builder_error_quiz_options: "Mindst to valgmuligheder kræves.", builder_error_quiz_correct: "Vælg det korrekte svar.",
        builder_error_prompt: "Indtast en opgave.", builder_validation: "Kontrollér de markerede felter."
      },
      tr: {
        builder_create_lesson: "Ders oluştur", builder_create_title: "Yeni ders", builder_create_subtitle: "Dersi nasıl oluşturacağını seç.",
        builder_create_ai: "Yapay zekâ ile", builder_create_manual: "Elle (Oluşturucu)", builder_create_import: "JSON içe aktar",
        builder_create_ai_hint: "AI Studio mevcut kurs ve Ders türüyle açılır.",
        builder_create_manual_hint: "JSON olmadan dostça formlar.", builder_create_import_hint: "Mevcut içe aktarma penceresi ve şablonlar.",
        builder_draft_title: "Taslak bulundu", builder_draft_summary: "Son değişiklik: {time}",
        builder_draft_continue: "Taslağa devam et", builder_draft_restart: "Baştan başla", builder_draft_saved: "Taslak kaydedildi",
        builder_draft_saving: "Taslak kaydediliyor…", builder_back: "Geri", builder_save: "Dersi kaydet", builder_undo: "Geri al",
        builder_redo: "Yinele", builder_lesson_saved: "Ders oluşturuldu", builder_lesson_updated: "Ders güncellendi",
        builder_lesson_title: "Ders başlığı", builder_level: "Seviye", builder_subtitle: "Alt başlık",
        builder_module: "Modül", builder_duration: "Süre", builder_badge: "Rozet",
        builder_blocks: "Ders blokları", builder_add_block: "Blok ekle", builder_no_blocks: "Henüz blok yok. İlkini ekle.",
        builder_block_title: "Blok başlığı", builder_move_up: "Yukarı", builder_move_down: "Aşağı",
        builder_duplicate: "Çoğalt", builder_delete_block: "Bloğu sil", builder_delete_block_title: "Blok silinsin mi?",
        builder_delete_block_message: "Blok taslaktan kaldırılacak.", builder_theory_content: "Açıklama",
        builder_rule_lines: "Kural satırları", builder_rule_hint: "prompt | text | tone (cyan, emerald, red, muted) — her satırda bir tane",
        builder_tip: "İpucu", builder_formulas: "Formüller", builder_formulas_hint: "label | structure | example | note — her satırda bir tane", builder_mistakes: "Hatalar", builder_mistakes_hint: "bad | good | why — her satırda bir tane", builder_grammar_notes: "Dilbilgisi notları", builder_notes_hint: "phrase | explanation — her satırda bir tane", builder_terminal_label: "Terminal etiketi", builder_intro: "Giriş",
        builder_reading_text: "Okuma metni (HTML izinli)", builder_reading_hint: "Zengin metin kayıtta temizlenecek.",
        builder_word_count: "Kelime sayısı etiketi", builder_glossary_hint: "Sözlük ipucu", builder_dialogue_setting: "Mekân",
        builder_dialogue_date: "Tarih / saat", builder_participants: "Konuşmacılar", builder_add_participant: "Konuşmacı ekle",
        builder_no_participants: "Önce en az bir konuşmacı ekle.", builder_participant_name: "Ad", builder_tone: "Ton",
        builder_messages: "Mesajlar", builder_add_message: "Mesaj ekle", builder_message_from: "Kim konuşuyor",
        builder_message_side: "Taraf", builder_side_left: "Sol (diğer kişi)", builder_side_right: "Sağ (ana karakter)",
        builder_message_text: "Mesaj metni", builder_message_time: "Saat", builder_quiz_questions: "Sorular",
        builder_add_question: "Soru ekle", builder_question: "Soru", builder_options: "Seçenekler",
        builder_options_hint: "Her satırda bir seçenek", builder_correct: "Doğru cevap", builder_explanation: "Açıklama",
        builder_practice_prompt: "Görev", builder_practice_brief: "Kısa bilgi", builder_min_words: "Minimum kelime",
        builder_max_words: "Maksimum kelime", builder_constraints: "Kısıtlar", builder_suggestions: "Başlangıç cümleleri",
        builder_checklist: "Kontrol listesi", builder_placeholder: "Placeholder", builder_lines_hint: "Her satırda bir öğe",
        builder_delete_participant_title: "Konuşmacı silinsin mi?", builder_delete_participant_message: "Mesajları da silinecek.",
        builder_edit_lesson: "Düzenle", builder_edit_confirm_title: "Oluşturucu açılsın mı?",
        builder_edit_confirm_message: "Ders oluşturucuda açılacak. Değişiklikler yalnızca kayıttan sonra uygulanır.",
        builder_copy_json: "JSON kopyala", builder_json_copied: "JSON kopyalandı", builder_json_copy_failed: "JSON kopyalanamadı",
        builder_error_lesson_title: "Ders başlığını gir.", builder_error_blocks: "En az bir blok ekle.",
        builder_error_block_title: "Blok başlığını gir.", builder_error_content: "Bir açıklama ekle.",
        builder_error_reading: "Okuma metni ekle.", builder_error_participants: "En az bir konuşmacı ekle.",
        builder_error_messages: "En az bir mesaj ekle.", builder_error_message_from: "Bir konuşmacı seç.",
        builder_error_message_text: "Mesaj metnini gir.", builder_error_quiz_question: "Bir soru gir.",
        builder_error_quiz_options: "En az iki seçenek gerekli.", builder_error_quiz_correct: "Doğru seçeneği seç.",
        builder_error_prompt: "Bir görev gir.", builder_validation: "İşaretli alanları kontrol et."
      }
    };
    Object.entries(E4_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E5_UI_TRANSLATIONS = {
      ru: {
        builder_ai_select: "Выбрать для ИИ", builder_ai_open: "ИИ-соавтор", builder_ai_title: "ИИ-соавтор",
        builder_ai_close: "Закрыть ИИ-соавтора", builder_ai_context: "Контекст ИИ", builder_ai_selected: "Выбран блок: {type}",
        builder_ai_no_selection: "Выбери блок кнопкой «Выбрать для ИИ» или оформи весь урок.", builder_ai_whole: "Оформить весь урок",
        builder_ai_whole_task: "Оформи весь урок: исправь грамматику, опечатки и неверные ответы, расставь теги и приведи структуру к схеме.",
        builder_ai_task: "Задача", builder_ai_placeholder: "Например: добавь 2 вопроса на Past Perfect", builder_ai_send: "Отправить",
        builder_ai_private: "История чата хранится только в этой сессии конструктора.", builder_ai_you: "Ты", builder_ai_assistant: "ИИ-соавтор",
        builder_ai_preview: "Предпросмотр", builder_ai_preview_ready: "Предпросмотр готов. Ничего не изменится без подтверждения.",
        builder_ai_blocks: "Блоков", builder_before: "До", builder_after: "После", builder_ai_no_changes: "Изменений не найдено.", builder_ai_apply: "Применить",
        builder_ai_reject: "Отклонить", builder_ai_repeat: "Повторить", builder_ai_retry: "Повторить запрос",
        builder_ai_change_provider: "Сменить модель/провайдера", builder_ai_cancel: "Отменить запрос",
        builder_ai_status_generating: "Генерирую…", builder_ai_status_checking: "Проверяю JSON…",
        builder_ai_status_retry_invalid: "JSON не прошёл проверку. Повторяю…", builder_ai_status_ready: "Готово",
        builder_ai_status_cancelled: "Запрос отменён.", builder_ai_status_cancelling: "Отменяю…",
        builder_ai_invalid_json: "ИИ вернул невалидный JSON. Урок не изменён.", builder_ai_invalid_schema: "JSON не соответствует схеме блока. Урок не изменён.",
        builder_ai_block_mismatch: "ИИ вернул блок другого типа. Урок не изменён.", builder_ai_no_block: "Сначала выбери блок для ИИ.",
        builder_ai_cancelled: "Запрос отменён.", builder_ai_applied: "Изменения применены.", builder_ai_rejected: "Предпросмотр отклонён.",
        builder_ai_error: "Не удалось получить ответ ИИ.", builder_ai_task_required: "Сначала опиши задачу для блока.", builder_ai_whole_lesson: "Весь урок",
        builder_ai_rules: "Правила", builder_ai_formulas: "Формулы", builder_ai_mistakes: "Ошибки", builder_ai_characters: "Символов",
        builder_ai_words: "Слов", builder_ai_participants: "Собеседников", builder_ai_messages: "Реплик",
        builder_ai_questions: "Вопросов", builder_ai_options: "Вариантов", builder_ai_constraints: "Ограничений",
        builder_ai_suggestions: "Фраз", builder_ai_checklist: "Пунктов чек-листа"
      },
      en: {
        builder_ai_select: "Select for AI", builder_ai_open: "AI co-author", builder_ai_title: "AI co-author",
        builder_ai_close: "Close AI co-author", builder_ai_context: "AI context", builder_ai_selected: "Selected block: {type}",
        builder_ai_no_selection: "Select a block with “Select for AI” or improve the whole lesson.", builder_ai_whole: "Polish whole lesson",
        builder_ai_whole_task: "Polish the whole lesson: fix grammar, typos and incorrect answers, add tags and align the structure with the schema.",
        builder_ai_task: "Task", builder_ai_placeholder: "For example: add 2 questions about Past Perfect", builder_ai_send: "Send",
        builder_ai_private: "Chat history is kept only in this builder session.", builder_ai_you: "You", builder_ai_assistant: "AI co-author",
        builder_ai_preview: "Preview", builder_ai_preview_ready: "Preview ready. Nothing changes without confirmation.",
        builder_ai_blocks: "Blocks", builder_before: "Before", builder_after: "After", builder_ai_no_changes: "No changes found.", builder_ai_apply: "Apply",
        builder_ai_reject: "Reject", builder_ai_repeat: "Repeat", builder_ai_retry: "Retry request",
        builder_ai_change_provider: "Change model/provider", builder_ai_cancel: "Cancel request",
        builder_ai_status_generating: "Generating…", builder_ai_status_checking: "Checking JSON…",
        builder_ai_status_retry_invalid: "JSON failed validation. Retrying…", builder_ai_status_ready: "Ready",
        builder_ai_status_cancelled: "Request cancelled.", builder_ai_status_cancelling: "Cancelling…",
        builder_ai_invalid_json: "The AI returned invalid JSON. The lesson was not changed.", builder_ai_invalid_schema: "JSON does not match the block schema. The lesson was not changed.",
        builder_ai_block_mismatch: "The AI returned a different block type. The lesson was not changed.", builder_ai_no_block: "Select a block for AI first.",
        builder_ai_cancelled: "Request cancelled.", builder_ai_applied: "Changes applied.", builder_ai_rejected: "Preview rejected.",
        builder_ai_error: "Could not get an AI response.", builder_ai_task_required: "Describe the block task first.", builder_ai_whole_lesson: "Whole lesson",
        builder_ai_rules: "Rules", builder_ai_formulas: "Formulas", builder_ai_mistakes: "Mistakes", builder_ai_characters: "Characters",
        builder_ai_words: "Words", builder_ai_participants: "Participants", builder_ai_messages: "Messages",
        builder_ai_questions: "Questions", builder_ai_options: "Options", builder_ai_constraints: "Constraints",
        builder_ai_suggestions: "Suggestions", builder_ai_checklist: "Checklist items"
      },
      da: {
        builder_ai_select: "Vælg til AI", builder_ai_open: "AI-medforfatter", builder_ai_title: "AI-medforfatter",
        builder_ai_close: "Luk AI-medforfatter", builder_ai_context: "AI-kontekst", builder_ai_selected: "Valgt blok: {type}",
        builder_ai_no_selection: "Vælg en blok med “Vælg til AI”, eller forbedr hele lektionen.", builder_ai_whole: "Forbedr hele lektionen",
        builder_ai_whole_task: "Forbedr hele lektionen: ret grammatik, tastefejl og forkerte svar, tilføj tags og bring strukturen i overensstemmelse med skemaet.",
        builder_ai_task: "Opgave", builder_ai_placeholder: "For eksempel: tilføj 2 spørgsmål om Past Perfect", builder_ai_send: "Send",
        builder_ai_private: "Chathistorik gemmes kun i denne buildersession.", builder_ai_you: "Dig", builder_ai_assistant: "AI-medforfatter",
        builder_ai_preview: "Forhåndsvisning", builder_ai_preview_ready: "Forhåndsvisning klar. Intet ændres uden bekræftelse.",
        builder_ai_blocks: "Blokke", builder_before: "Før", builder_after: "Efter", builder_ai_no_changes: "Ingen ændringer fundet.", builder_ai_apply: "Anvend",
        builder_ai_reject: "Afvis", builder_ai_repeat: "Gentag", builder_ai_retry: "Prøv igen",
        builder_ai_change_provider: "Skift model/udbyder", builder_ai_cancel: "Annuller anmodning",
        builder_ai_status_generating: "Genererer…", builder_ai_status_checking: "Kontrollerer JSON…",
        builder_ai_status_retry_invalid: "JSON bestod ikke valideringen. Prøver igen…", builder_ai_status_ready: "Klar",
        builder_ai_status_cancelled: "Anmodning annulleret.", builder_ai_status_cancelling: "Annullerer…",
        builder_ai_invalid_json: "AI returnerede ugyldig JSON. Lektionen blev ikke ændret.", builder_ai_invalid_schema: "JSON matcher ikke blokkens skema. Lektionen blev ikke ændret.",
        builder_ai_block_mismatch: "AI returnerede en anden bloktype. Lektionen blev ikke ændret.", builder_ai_no_block: "Vælg først en blok til AI.",
        builder_ai_cancelled: "Anmodning annulleret.", builder_ai_applied: "Ændringer anvendt.", builder_ai_rejected: "Forhåndsvisning afvist.",
        builder_ai_error: "Kunne ikke få et AI-svar.", builder_ai_task_required: "Beskriv blokopgaven først.", builder_ai_whole_lesson: "Hele lektionen",
        builder_ai_rules: "Regler", builder_ai_formulas: "Formler", builder_ai_mistakes: "Fejl", builder_ai_characters: "Tegn",
        builder_ai_words: "Ord", builder_ai_participants: "Deltagere", builder_ai_messages: "Beskeder",
        builder_ai_questions: "Spørgsmål", builder_ai_options: "Valgmuligheder", builder_ai_constraints: "Begrænsninger",
        builder_ai_suggestions: "Sætninger", builder_ai_checklist: "Tjeklistepunkter"
      },
      tr: {
        builder_ai_select: "Yapay zekâ için seç", builder_ai_open: "Yapay zekâ ortak yazar", builder_ai_title: "Yapay zekâ ortak yazar",
        builder_ai_close: "Yapay zekâ ortak yazarı kapat", builder_ai_context: "Yapay zekâ bağlamı", builder_ai_selected: "Seçilen blok: {type}",
        builder_ai_no_selection: "“Yapay zekâ için seç” ile bir blok seç veya tüm dersi iyileştir.", builder_ai_whole: "Tüm dersi düzenle",
        builder_ai_whole_task: "Tüm dersi düzenle: dilbilgisi, yazım ve yanlış cevapları düzelt, etiket ekle ve yapıyı şemaya uygun hale getir.",
        builder_ai_task: "Görev", builder_ai_placeholder: "Örneğin: Past Perfect hakkında 2 soru ekle", builder_ai_send: "Gönder",
        builder_ai_private: "Sohbet geçmişi yalnızca bu oluşturucu oturumunda tutulur.", builder_ai_you: "Sen", builder_ai_assistant: "Yapay zekâ ortak yazar",
        builder_ai_preview: "Önizleme", builder_ai_preview_ready: "Önizleme hazır. Onay olmadan hiçbir şey değişmez.",
        builder_ai_blocks: "Bloklar", builder_before: "Önce", builder_after: "Sonra", builder_ai_no_changes: "Değişiklik bulunamadı.", builder_ai_apply: "Uygula",
        builder_ai_reject: "Reddet", builder_ai_repeat: "Yinele", builder_ai_retry: "İsteği yinele",
        builder_ai_change_provider: "Model/sağlayıcı değiştir", builder_ai_cancel: "İsteği iptal et",
        builder_ai_status_generating: "Oluşturuyorum…", builder_ai_status_checking: "JSON kontrol ediliyor…",
        builder_ai_status_retry_invalid: "JSON doğrulamadan geçmedi. Yeniden deniyorum…", builder_ai_status_ready: "Hazır",
        builder_ai_status_cancelled: "İstek iptal edildi.", builder_ai_status_cancelling: "İptal ediliyor…",
        builder_ai_invalid_json: "Yapay zekâ geçersiz JSON döndürdü. Ders değiştirilmedi.", builder_ai_invalid_schema: "JSON blok şemasına uymuyor. Ders değiştirilmedi.",
        builder_ai_block_mismatch: "Yapay zekâ farklı bir blok türü döndürdü. Ders değiştirilmedi.", builder_ai_no_block: "Önce yapay zekâ için bir blok seç.",
        builder_ai_cancelled: "İstek iptal edildi.", builder_ai_applied: "Değişiklikler uygulandı.", builder_ai_rejected: "Önizleme reddedildi.",
        builder_ai_error: "Yapay zekâ yanıtı alınamadı.", builder_ai_task_required: "Önce blok görevini açıkla.", builder_ai_whole_lesson: "Tüm ders",
        builder_ai_rules: "Kurallar", builder_ai_formulas: "Formüller", builder_ai_mistakes: "Hatalar", builder_ai_characters: "Karakter",
        builder_ai_words: "Kelime", builder_ai_participants: "Konuşmacılar", builder_ai_messages: "Mesajlar",
        builder_ai_questions: "Sorular", builder_ai_options: "Seçenekler", builder_ai_constraints: "Kısıtlar",
        builder_ai_suggestions: "Cümleler", builder_ai_checklist: "Kontrol listesi"
      }
    };
    Object.entries(E5_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E6_UI_TRANSLATIONS = {
      ru: {
        theory_key_phrases: "Разбираем", theory_fun_fact: "Интересно знать",
        builder_key_phrases: "Ключевые фразы", builder_key_phrases_hint: "original | translation | note — по одной в строке",
        builder_fun_fact: "Интересно знать", builder_glossary: "Глоссарий", builder_glossary_hint_form: "word | translation | explanation — по одной в строке",
        gloss_add: "Добавить в словарь", gloss_added: "Добавлено в словарь", gloss_merged: "Слово уже было — объединено",
        gloss_show: "Показать перевод", gloss_close: "Закрыть", gloss_invalid: "Не удалось определить слово",
        builder_ai_validation_detail: "Данные не прошли проверку: {details}",
        builder_ai_truncated: "Ответ ИИ обрезан ({n} символов). Урок не изменён.", builder_ai_empty: "ИИ вернул пустой ответ."
      },
      en: {
        theory_key_phrases: "Let's break it down", theory_fun_fact: "Good to know",
        builder_key_phrases: "Key phrases", builder_key_phrases_hint: "original | translation | note — one per line",
        builder_fun_fact: "Good to know", builder_glossary: "Glossary", builder_glossary_hint_form: "word | translation | explanation — one per line",
        gloss_add: "Add to vocabulary", gloss_added: "Added to vocabulary", gloss_merged: "Word already existed — merged",
        gloss_show: "Show translation", gloss_close: "Close", gloss_invalid: "Could not determine the word",
        builder_ai_validation_detail: "Data failed validation: {details}",
        builder_ai_truncated: "The AI response was truncated ({n} characters). The lesson was not changed.", builder_ai_empty: "The AI returned an empty response."
      },
      da: {
        theory_key_phrases: "Lad os se på det", theory_fun_fact: "Godt at vide",
        builder_key_phrases: "Nøglefraser", builder_key_phrases_hint: "original | translation | note — én pr. linje",
        builder_fun_fact: "Godt at vide", builder_glossary: "Ordliste", builder_glossary_hint_form: "word | translation | explanation — én pr. linje",
        gloss_add: "Føj til ordforråd", gloss_added: "Føjet til ordforråd", gloss_merged: "Ordet fandtes allerede — flettet",
        gloss_show: "Vis oversættelse", gloss_close: "Luk", gloss_invalid: "Kunne ikke bestemme ordet",
        builder_ai_validation_detail: "Data bestod ikke valideringen: {details}",
        builder_ai_truncated: "AI-svaret blev afkortet ({n} tegn). Lektionen blev ikke ændret.", builder_ai_empty: "AI returnerede et tomt svar."
      },
      tr: {
        theory_key_phrases: "İnceleyelim", theory_fun_fact: "Bilmekte fayda var",
        builder_key_phrases: "Anahtar ifadeler", builder_key_phrases_hint: "original | translation | note — her satırda bir tane",
        builder_fun_fact: "Bilmekte fayda var", builder_glossary: "Sözlük", builder_glossary_hint_form: "word | translation | explanation — her satırda bir tane",
        gloss_add: "Sözlüğe ekle", gloss_added: "Sözlüğe eklendi", gloss_merged: "Kelime zaten vardı — birleştirildi",
        gloss_show: "Çeviriyi göster", gloss_close: "Kapat", gloss_invalid: "Kelime belirlenemedi",
        builder_ai_validation_detail: "Veriler doğrulamadan geçmedi: {details}",
        builder_ai_truncated: "Yapay zekâ yanıtı kesildi ({n} karakter). Ders değiştirilmedi.", builder_ai_empty: "Yapay zekâ boş yanıt döndürdü."
      }
    };
    Object.entries(E6_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E7_UI_TRANSLATIONS = {
      ru: {
        speech_listen: "Слушать", speech_pause: "Пауза", speech_resume: "Продолжить", speech_stop: "Стоп",
        speech_speed: "Скорость", speech_voice_missing: "Голос для этого языка не найден на устройстве.",
        speech_unsupported: "Озвучка недоступна в этом браузере.", cannot_hide_current: "Нельзя скрыть текущий активный курс.",
        cannot_hide_last: "Нельзя скрыть последний видимый курс."
      },
      en: {
        speech_listen: "Listen", speech_pause: "Pause", speech_resume: "Resume", speech_stop: "Stop",
        speech_speed: "Speed", speech_voice_missing: "No voice for this language was found on the device.",
        speech_unsupported: "Speech is not available in this browser.", cannot_hide_current: "You cannot hide the active course.",
        cannot_hide_last: "You cannot hide the last visible course."
      },
      da: {
        speech_listen: "Lyt", speech_pause: "Pause", speech_resume: "Fortsæt", speech_stop: "Stop",
        speech_speed: "Hastighed", speech_voice_missing: "Der blev ikke fundet en stemme til dette sprog på enheden.",
        speech_unsupported: "Oplæsning er ikke tilgængelig i denne browser.", cannot_hide_current: "Du kan ikke skjule det aktive kursus.",
        cannot_hide_last: "Du kan ikke skjule det sidste synlige kursus."
      },
      tr: {
        speech_listen: "Dinle", speech_pause: "Duraklat", speech_resume: "Devam et", speech_stop: "Durdur",
        speech_speed: "Hız", speech_voice_missing: "Bu dil için cihazda ses bulunamadı.",
        speech_unsupported: "Bu tarayıcıda sesli okuma kullanılamıyor.", cannot_hide_current: "Etkin kursu gizleyemezsin.",
        cannot_hide_last: "Son görünür kursu gizleyemezsin."
      }
    };
    Object.entries(E7_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E8_UI_TRANSLATIONS = {
      ru: { active_courses_count: "{n} курсов" },
      en: { active_courses_count: "{n} courses" },
      da: { active_courses_count: "{n} kurser" },
      tr: { active_courses_count: "{n} kurs" }
    };
    Object.entries(E8_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E9_UI_TRANSLATIONS = {
      ru: { loading: "Загрузка…", retry: "Повторить", import_failed: "Импорт не удался: {message}", import_empty: "Вставь JSON перед импортом.", import_success: "Импорт завершён", import_updated: "обновлено {n}", sync_error: "Ошибка синхронизации", sync_retry_failed: "Не удалось повторить синхронизацию." },
      en: { loading: "Loading…", retry: "Retry", import_failed: "Import failed: {message}", import_empty: "Paste JSON before importing.", import_success: "Import complete", import_updated: "updated {n}", sync_error: "Sync error", sync_retry_failed: "Could not retry sync." },
      da: { loading: "Indlæser…", retry: "Prøv igen", import_failed: "Import mislykkedes: {message}", import_empty: "Indsæt JSON før import.", import_success: "Import fuldført", import_updated: "opdateret {n}", sync_error: "Synkroniseringsfejl", sync_retry_failed: "Kunne ikke prøve synkronisering igen." },
      tr: { loading: "Yükleniyor…", retry: "Tekrar dene", import_failed: "İçe aktarma başarısız: {message}", import_empty: "İçe aktarmadan önce JSON yapıştır.", import_success: "İçe aktarma tamamlandı", import_updated: "güncellendi {n}", sync_error: "Eşitleme hatası", sync_retry_failed: "Eşitleme yeniden denenemedi." }
    };
    Object.entries(E9_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E11_UI_TRANSLATIONS = {
      ru: {
        sidebar_slogan: "Языки без лишнего шума", sidebar_note: "Данные хранятся на этом устройстве. Синхронизация — по желанию.",
        nav_home: "Главная", nav_lessons: "Уроки", nav_practice: "Практика и повторение", nav_my_vocabulary: "Мой словарь",
        nav_progress: "Мой прогресс", nav_ai_studio: "ИИ-студия", nav_group_learn: "Учиться", nav_group_tools: "Инструменты", nav_group_progress: "Прогресс", nav_practice_short: "Практика", nav_vocab_short: "Словарь",
        search_placeholder: "Поиск по урокам и словам", search_no_results: "Ничего не найдено", search_lessons: "Уроки", search_words: "Слова",
        home_morning: "Доброе утро", home_day: "Добрый день", home_evening: "Добрый вечер", home_greeting_name: "{greeting}, {name}!",
        home_continue: "Продолжить обучение", home_start: "Начать первый урок", home_continue_hint: "Ты остановился здесь", home_block: "Блок {n}",
        home_start_body: "Начни с короткого урока — без спешки и лишних настроек.", home_create: "Создать первый урок",
        home_options: "Можно продолжить так", home_option_lesson: "Следующий урок", home_option_stories: "Истории", home_option_vocab: "Словарь",
        home_review: "Пора повторить", home_review_body: "Слова, которые уже ждут повторения: {n}. Это займёт несколько минут.",
        home_review_cta: "Начать повторение", home_review_progress: "{done} из {total} слов вне очереди", home_tiles: "Твой прогресс",
        tile_due: "к повторению", tile_new: "новые слова", tile_learned: "выучено", tile_weak: "слабые места",
        home_hint_title: "Что ещё можно делать", home_hint_1: "Слушать истории и читать с переводом слов.", home_hint_2: "Повторять слова по карточкам.", home_hint_3: "Смотреть прогресс без лишних цифр.",
        home_hint_dismiss: "Скрыть подсказку", home_empty_title: "Здесь пока пусто", home_empty_body: "Начни с первого урока или добавь свой материал.",
        practice_title: "Практика и повторение", practice_subtitle: "Короткие действия, которые помогают не забывать.",
        practice_review: "Повторение слов", practice_tests: "Тесты", practice_weak: "Слабые места", practice_writing: "Письмо",
        practice_review_empty: "Пока нечего повторять. Добавь слова из уроков или словаря.", practice_weak_empty: "Слабых мест пока нет — это хорошо.",
        practice_go_vocab: "Открыть словарь", practice_go_tests: "К тестам", progress_title: "Мой прогресс",
        progress_subtitle: "Только то, что действительно произошло.", progress_lessons: "Уроки", progress_words: "Слова",
        progress_stories: "Истории", progress_quizzes: "Тесты", progress_empty: "Прогресс появится после первого урока.",
        progress_start: "Начать урок", home_goal_lesson: "Продолжить урок", home_goal_review: "Повторить слова", home_goal_stories: "Прочитать историю",
        weak_errors: "Ошибок: {n}", loading_section: "Загружаю…", retry_section: "Повторить"
      },
      en: {
        sidebar_slogan: "Languages without the noise", sidebar_note: "Data stays on this device. Sync is optional.",
        nav_home: "Home", nav_lessons: "Lessons", nav_practice: "Practice & review", nav_my_vocabulary: "My vocabulary",
        nav_progress: "My progress", nav_ai_studio: "AI Studio", nav_group_learn: "Learn", nav_group_tools: "Tools", nav_group_progress: "Progress", nav_practice_short: "Practice", nav_vocab_short: "Vocabulary",
        search_placeholder: "Search lessons and words", search_no_results: "Nothing found", search_lessons: "Lessons", search_words: "Words",
        home_morning: "Good morning", home_day: "Good afternoon", home_evening: "Good evening", home_greeting_name: "{greeting}, {name}!",
        home_continue: "Continue learning", home_start: "Start your first lesson", home_continue_hint: "You stopped here", home_block: "Block {n}",
        home_start_body: "Start with a short lesson — no rush, no setup.", home_create: "Create first lesson",
        home_options: "Pick up where you left off", home_option_lesson: "Next lesson", home_option_stories: "Stories", home_option_vocab: "Vocabulary",
        home_review: "Time to review", home_review_body: "Words waiting for review: {n}. It only takes a few minutes.",
        home_review_cta: "Start review", home_review_progress: "{done} of {total} words out of the queue", home_tiles: "Your progress",
        tile_due: "to review", tile_new: "new words", tile_learned: "learned", tile_weak: "weak spots",
        home_hint_title: "What else you can do", home_hint_1: "Listen to stories and read with word translations.", home_hint_2: "Review words with flashcards.", home_hint_3: "See progress without noisy numbers.",
        home_hint_dismiss: "Hide hint", home_empty_title: "Nothing here yet", home_empty_body: "Start with your first lesson or add your own material.",
        practice_title: "Practice & review", practice_subtitle: "Short actions that help you remember.",
        practice_review: "Word review", practice_tests: "Tests", practice_weak: "Weak spots", practice_writing: "Writing",
        practice_review_empty: "Nothing to review yet. Add words from lessons or vocabulary.", practice_weak_empty: "No weak spots yet — good.",
        practice_go_vocab: "Open vocabulary", practice_go_tests: "Go to tests", progress_title: "My progress",
        progress_subtitle: "Only what actually happened.", progress_lessons: "Lessons", progress_words: "Words",
        progress_stories: "Stories", progress_quizzes: "Tests", progress_empty: "Progress will appear after your first lesson.",
        progress_start: "Start a lesson", home_goal_lesson: "Continue a lesson", home_goal_review: "Review words", home_goal_stories: "Read a story",
        weak_errors: "Mistakes: {n}", loading_section: "Loading…", retry_section: "Retry"
      },
      da: {
        sidebar_slogan: "Sprog uden støj", sidebar_note: "Data bliver på denne enhed. Synkronisering er valgfri.",
        nav_home: "Hjem", nav_lessons: "Lektioner", nav_practice: "Øvelse og gentagelse", nav_my_vocabulary: "Mit ordforråd",
        nav_progress: "Min fremgang", nav_ai_studio: "AI-studie", nav_group_learn: "Lær", nav_group_tools: "Værktøjer", nav_group_progress: "Fremgang", nav_practice_short: "Øvelse", nav_vocab_short: "Ordforråd",
        search_placeholder: "Søg i lektioner og ord", search_no_results: "Intet fundet", search_lessons: "Lektioner", search_words: "Ord",
        home_morning: "Godmorgen", home_day: "God eftermiddag", home_evening: "God aften", home_greeting_name: "{greeting}, {name}!",
        home_continue: "Fortsæt læring", home_start: "Start din første lektion", home_continue_hint: "Du stoppede her", home_block: "Blok {n}",
        home_start_body: "Begynd med en kort lektion — ingen hast, ingen opsætning.", home_create: "Opret første lektion",
        home_options: "Fortsæt hvor du slap", home_option_lesson: "Næste lektion", home_option_stories: "Historier", home_option_vocab: "Ordforråd",
        home_review: "Tid til gentagelse", home_review_body: "Ord der venter: {n}. Det tager få minutter.",
        home_review_cta: "Start gentagelse", home_review_progress: "{done} af {total} ord ude af køen", home_tiles: "Din fremgang",
        tile_due: "til gentagelse", tile_new: "nye ord", tile_learned: "lært", tile_weak: "svage steder",
        home_hint_title: "Hvad du ellers kan", home_hint_1: "Lyt til historier og læs med ordoversættelser.", home_hint_2: "Gentag ord med kort.", home_hint_3: "Se fremgang uden støjende tal.",
        home_hint_dismiss: "Skjul tip", home_empty_title: "Her er tomt endnu", home_empty_body: "Start med din første lektion eller tilføj dit eget materiale.",
        practice_title: "Øvelse og gentagelse", practice_subtitle: "Korte handlinger, der hjælper dig med at huske.",
        practice_review: "Ordgentagelse", practice_tests: "Tests", practice_weak: "Svage steder", practice_writing: "Skrivning",
        practice_review_empty: "Intet at gentage endnu. Tilføj ord fra lektioner eller ordforråd.", practice_weak_empty: "Ingen svage steder endnu — godt.",
        practice_go_vocab: "Åbn ordforråd", practice_go_tests: "Gå til tests", progress_title: "Min fremgang",
        progress_subtitle: "Kun det, der faktisk skete.", progress_lessons: "Lektioner", progress_words: "Ord",
        progress_stories: "Historier", progress_quizzes: "Tests", progress_empty: "Fremgang vises efter din første lektion.",
        progress_start: "Start en lektion", home_goal_lesson: "Fortsæt en lektion", home_goal_review: "Gentag ord", home_goal_stories: "Læs en historie",
        weak_errors: "Fejl: {n}", loading_section: "Indlæser…", retry_section: "Prøv igen"
      },
      tr: {
        sidebar_slogan: "Gürültüsüz diller", sidebar_note: "Veriler bu cihazda kalır. Eşitleme isteğe bağlıdır.",
        nav_home: "Ana sayfa", nav_lessons: "Dersler", nav_practice: "Alıştırma ve tekrar", nav_my_vocabulary: "Sözlüğüm",
        nav_progress: "İlerlemem", nav_ai_studio: "AI stüdyosu", nav_group_learn: "Öğren", nav_group_tools: "Araçlar", nav_group_progress: "İlerleme", nav_practice_short: "Alıştırma", nav_vocab_short: "Sözlük",
        search_placeholder: "Derslerde ve kelimelerde ara", search_no_results: "Sonuç yok", search_lessons: "Dersler", search_words: "Kelimeler",
        home_morning: "Günaydın", home_day: "İyi günler", home_evening: "İyi akşamlar", home_greeting_name: "{greeting}, {name}!",
        home_continue: "Öğrenmeye devam et", home_start: "İlk dersine başla", home_continue_hint: "Burada kaldın", home_block: "Bölüm {n}",
        home_start_body: "Kısa bir dersle başla — acele yok, ayar yok.", home_create: "İlk dersi oluştur",
        home_options: "Kaldığın yerden devam et", home_option_lesson: "Sonraki ders", home_option_stories: "Hikâyeler", home_option_vocab: "Sözlük",
        home_review: "Tekrar zamanı", home_review_body: "Tekrar bekleyen kelimeler: {n}. Birkaç dakika sürer.",
        home_review_cta: "Tekrara başla", home_review_progress: "{total} kelimeden {done} tanesi kuyruk dışında", home_tiles: "İlerlemen",
        tile_due: "tekrarda", tile_new: "yeni kelime", tile_learned: "öğrenildi", tile_weak: "zayıf noktalar",
        home_hint_title: "Başka neler yapabilirsin", home_hint_1: "Hikâyeleri dinle ve kelime çevirileriyle oku.", home_hint_2: "Kelimeleri kartlarla tekrar et.", home_hint_3: "Gürültüsüz sayılarla ilerlemeni gör.",
        home_hint_dismiss: "İpucunu gizle", home_empty_title: "Burası henüz boş", home_empty_body: "İlk dersinle başla veya kendi materyalini ekle.",
        practice_title: "Alıştırma ve tekrar", practice_subtitle: "Hatırlamana yardımcı kısa adımlar.",
        practice_review: "Kelime tekrarı", practice_tests: "Testler", practice_weak: "Zayıf noktalar", practice_writing: "Yazma",
        practice_review_empty: "Henüz tekrar edilecek bir şey yok. Derslerden veya sözlükten kelime ekle.", practice_weak_empty: "Henüz zayıf nokta yok — iyi.",
        practice_go_vocab: "Sözlüğü aç", practice_go_tests: "Testlere git", progress_title: "İlerlemem",
        progress_subtitle: "Yalnızca gerçekten olanlar.", progress_lessons: "Dersler", progress_words: "Kelimeler",
        progress_stories: "Hikâyeler", progress_quizzes: "Testler", progress_empty: "İlerleme ilk dersten sonra görünür.",
        progress_start: "Derse başla", home_goal_lesson: "Bir derse devam et", home_goal_review: "Kelimeleri tekrar et", home_goal_stories: "Bir hikâye oku",
        weak_errors: "Hatalar: {n}", loading_section: "Yükleniyor…", retry_section: "Tekrar dene"
      }
    };
    Object.entries(E11_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E12_UI_TRANSLATIONS = {
      ru: {
        mode_title: "Режим приложения", mode_simple: "Обычный", mode_simple_hint: "Только то, что нужно для учёбы",
        mode_advanced: "Продвинутый", mode_advanced_hint: "Импорт, редактор и ИИ-инструменты",
        onboarding_welcome: "Добро пожаловать", onboarding_welcome_body: "Научимся пользоваться LINGUA/OS за минуту.",
        onboarding_language: "Какой язык изучаешь?", onboarding_level: "Примерный уровень", onboarding_unknown: "Не знаю",
        onboarding_guide_title: "Как всё устроено", onboarding_guide_1: "Выбери урок на главной.", onboarding_guide_2: "Читай, слушай и отмечай слова.", onboarding_guide_3: "Повторяй слова в удобное время.",
        onboarding_next: "Дальше", onboarding_back: "Назад", onboarding_skip: "Пропустить", onboarding_start: "Начать",
        onboarding_demo: "Начать первый урок", onboarding_login: "Войти, чтобы сохранить прогресс", onboarding_finish: "Готово",
        onboarding_saved: "Можно изменить в настройках.",
        simple_create_title: "Что хочешь изучить?", simple_create_lead: "Напиши тему простыми словами — остальное соберём сами.",
        simple_topic: "Тема", simple_topic_placeholder: "Например: заказать кофе, разговор о работе", simple_goal: "Цель", simple_level: "Уровень",
        simple_goal_travel: "Для поездок", simple_goal_work: "Для работы", simple_goal_talk: "Для общения", simple_goal_grammar: "Разобраться в грамматике",
        simple_generate: "Создать урок", simple_generating: "Собираю урок…", simple_ai_unavailable: "ИИ сейчас недоступен. Вот готовые уроки — можно начать с них.",
        simple_ready: "Готовые уроки", simple_created: "Урок создан", simple_create_failed: "Не получилось создать урок. Попробуй ещё раз или выбери готовый.",
        simple_no_lessons: "Пока нет готовых уроков. Создай первый.",
        path_title: "Учебный путь", path_intro: "Знакомство", path_explain: "Объяснение", path_examples: "Примеры",
        path_practice: "Упражнение", path_sentence: "Своё предложение", path_check: "Проверка", path_review: "Повторить позже",
        path_available: "Доступно", path_missing: "Появится в этом уроке", path_review_hint: "Слова сохраняются в словарь и повторение."
      },
      en: {
        mode_title: "App mode", mode_simple: "Simple", mode_simple_hint: "Only what you need to learn",
        mode_advanced: "Advanced", mode_advanced_hint: "Import, editor and AI tools",
        onboarding_welcome: "Welcome", onboarding_welcome_body: "A one-minute tour of LINGUA/OS.",
        onboarding_language: "Which language are you learning?", onboarding_level: "Rough level", onboarding_unknown: "Not sure",
        onboarding_guide_title: "How it works", onboarding_guide_1: "Pick a lesson on Home.", onboarding_guide_2: "Read, listen and save words.", onboarding_guide_3: "Review words whenever it suits you.",
        onboarding_next: "Next", onboarding_back: "Back", onboarding_skip: "Skip", onboarding_start: "Start",
        onboarding_demo: "Start first lesson", onboarding_login: "Sign in to save progress", onboarding_finish: "Done",
        onboarding_saved: "You can change this in Settings.",
        simple_create_title: "What do you want to learn?", simple_create_lead: "Describe the topic in plain words — we’ll build the lesson.",
        simple_topic: "Topic", simple_topic_placeholder: "For example: ordering coffee, talking about work", simple_goal: "Goal", simple_level: "Level",
        simple_goal_travel: "For travel", simple_goal_work: "For work", simple_goal_talk: "For conversation", simple_goal_grammar: "Understand grammar",
        simple_generate: "Create lesson", simple_generating: "Building your lesson…", simple_ai_unavailable: "AI is unavailable right now. Here are ready lessons to start with.",
        simple_ready: "Ready lessons", simple_created: "Lesson created", simple_create_failed: "Could not create the lesson. Try again or pick a ready lesson.",
        simple_no_lessons: "No ready lessons yet. Create your first one.",
        path_title: "Learning path", path_intro: "Introduction", path_explain: "Explanation", path_examples: "Examples",
        path_practice: "Practice", path_sentence: "Your sentence", path_check: "Check", path_review: "Review later",
        path_available: "Available", path_missing: "Appears in this lesson", path_review_hint: "Words are saved to vocabulary and review."
      },
      da: {
        mode_title: "Apptilstand", mode_simple: "Enkel", mode_simple_hint: "Kun det, du har brug for",
        mode_advanced: "Avanceret", mode_advanced_hint: "Import, editor og AI-værktøjer",
        onboarding_welcome: "Velkommen", onboarding_welcome_body: "En kort rundvisning i LINGUA/OS.",
        onboarding_language: "Hvilket sprog lærer du?", onboarding_level: "Omtrentligt niveau", onboarding_unknown: "Ved det ikke",
        onboarding_guide_title: "Sådan virker det", onboarding_guide_1: "Vælg en lektion på Hjem.", onboarding_guide_2: "Læs, lyt og gem ord.", onboarding_guide_3: "Gentag ord, når det passer dig.",
        onboarding_next: "Næste", onboarding_back: "Tilbage", onboarding_skip: "Spring over", onboarding_start: "Start",
        onboarding_demo: "Start første lektion", onboarding_login: "Log ind for at gemme fremskridt", onboarding_finish: "Færdig",
        onboarding_saved: "Du kan ændre det i Indstillinger.",
        simple_create_title: "Hvad vil du lære?", simple_create_lead: "Beskriv emnet med enkle ord — vi bygger lektionen.",
        simple_topic: "Emne", simple_topic_placeholder: "F.eks.: bestille kaffe, tale om arbejde", simple_goal: "Mål", simple_level: "Niveau",
        simple_goal_travel: "Til rejser", simple_goal_work: "Til arbejde", simple_goal_talk: "Til samtale", simple_goal_grammar: "Forstå grammatik",
        simple_generate: "Opret lektion", simple_generating: "Bygger lektionen…", simple_ai_unavailable: "AI er utilgængelig nu. Her er klar lektioner.",
        simple_ready: "Klar lektioner", simple_created: "Lektion oprettet", simple_create_failed: "Lektionen kunne ikke oprettes. Prøv igen eller vælg en klar lektion.",
        simple_no_lessons: "Ingen klar lektioner endnu. Opret den første.",
        path_title: "Læringssti", path_intro: "Introduktion", path_explain: "Forklaring", path_examples: "Eksempler",
        path_practice: "Øvelse", path_sentence: "Din sætning", path_check: "Tjek", path_review: "Gentag senere",
        path_available: "Tilgængelig", path_missing: "Vises i denne lektion", path_review_hint: "Ord gemmes i ordforråd og gentagelse."
      },
      tr: {
        mode_title: "Uygulama modu", mode_simple: "Basit", mode_simple_hint: "Yalnızca öğrenmek için gerekenler",
        mode_advanced: "Gelişmiş", mode_advanced_hint: "İçe aktarma, düzenleyici ve AI araçları",
        onboarding_welcome: "Hoş geldin", onboarding_welcome_body: "LINGUA/OS turu bir dakika sürer.",
        onboarding_language: "Hangi dili öğreniyorsun?", onboarding_level: "Yaklaşık seviye", onboarding_unknown: "Bilmiyorum",
        onboarding_guide_title: "Nasıl çalışır", onboarding_guide_1: "Ana sayfada bir ders seç.", onboarding_guide_2: "Oku, dinle ve kelimeleri kaydet.", onboarding_guide_3: "Kelimeleri uygun olduğunda tekrar et.",
        onboarding_next: "İleri", onboarding_back: "Geri", onboarding_skip: "Atla", onboarding_start: "Başla",
        onboarding_demo: "İlk derse başla", onboarding_login: "İlerlemeyi kaydetmek için giriş yap", onboarding_finish: "Bitti",
        onboarding_saved: "Ayarlardan değiştirebilirsin.",
        simple_create_title: "Neyi öğrenmek istiyorsun?", simple_create_lead: "Konuyu basit kelimelerle yaz — dersi biz oluşturalım.",
        simple_topic: "Konu", simple_topic_placeholder: "Örneğin: kahve siparişi, iş hakkında konuşma", simple_goal: "Amaç", simple_level: "Seviye",
        simple_goal_travel: "Seyahat için", simple_goal_work: "İş için", simple_goal_talk: "Sohbet için", simple_goal_grammar: "Dil bilgisini anla",
        simple_generate: "Ders oluştur", simple_generating: "Ders hazırlanıyor…", simple_ai_unavailable: "AI şu anda kullanılamıyor. Hazır dersler:",
        simple_ready: "Hazır dersler", simple_created: "Ders oluşturuldu", simple_create_failed: "Ders oluşturulamadı. Tekrar dene veya hazır bir ders seç.",
        simple_no_lessons: "Henüz hazır ders yok. İlkini oluştur.",
        path_title: "Öğrenme yolu", path_intro: "Tanışma", path_explain: "Açıklama", path_examples: "Örnekler",
        path_practice: "Alıştırma", path_sentence: "Kendi cümlen", path_check: "Kontrol", path_review: "Sonra tekrar et",
        path_available: "Mevcut", path_missing: "Bu derste görünecek", path_review_hint: "Kelimeler sözlüğe ve tekrara kaydedilir."
      }
    };
    Object.entries(E12_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E13_UI_TRANSLATIONS = {
      ru: { theme_light: "Светлая", theme_dark: "Тёмная", accent: "Акцент", accent_blue: "Синий", accent_emerald: "Изумрудный", sidebar_collapse: "Свернуть меню", sidebar_expand: "Развернуть меню" },
      en: { theme_light: "Light", theme_dark: "Dark", accent: "Accent", accent_blue: "Blue", accent_emerald: "Emerald", sidebar_collapse: "Collapse menu", sidebar_expand: "Expand menu" },
      da: { theme_light: "Lys", theme_dark: "Mørk", accent: "Accent", accent_blue: "Blå", accent_emerald: "Smaragd", sidebar_collapse: "Skjul menu", sidebar_expand: "Vis menu" },
      tr: { theme_light: "Açık", theme_dark: "Koyu", accent: "Vurgu", accent_blue: "Mavi", accent_emerald: "Zümrüt", sidebar_collapse: "Menüyü daralt", sidebar_expand: "Menüyü genişlet" }
    };
    Object.entries(E13_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E14_UI_TRANSLATIONS = {
      ru: { reader_blocks: "Поблочно", reader_scroll: "Весь урок", reader_prev: "Назад", reader_next: "Вперёд", reader_progress: "Блок {current} из {total}", gloss_dictionary: "Словарное значение", gloss_context: "В контексте", gloss_in_vocab: "Уже в словаре", gloss_update: "Обновить контекст" },
      en: { reader_blocks: "Block reader", reader_scroll: "Full lesson", reader_prev: "Back", reader_next: "Next", reader_progress: "Block {current} of {total}", gloss_dictionary: "Dictionary meaning", gloss_context: "In context", gloss_in_vocab: "Already in vocabulary", gloss_update: "Update context" },
      da: { reader_blocks: "Bloklæser", reader_scroll: "Hele lektionen", reader_prev: "Tilbage", reader_next: "Næste", reader_progress: "Blok {current} af {total}", gloss_dictionary: "Ordbogsbetydning", gloss_context: "I kontekst", gloss_in_vocab: "Allerede i ordforrådet", gloss_update: "Opdater kontekst" },
      tr: { reader_blocks: "Blok okuyucu", reader_scroll: "Tüm ders", reader_prev: "Geri", reader_next: "İleri", reader_progress: "Blok {current} / {total}", gloss_dictionary: "Sözlük anlamı", gloss_context: "Bağlamda", gloss_in_vocab: "Zaten sözlükte", gloss_update: "Bağlamı güncelle" }
    };
    Object.entries(E14_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E15_UI_TRANSLATIONS = {
      ru: { catalog_search: "Поиск по урокам и целям", catalog_all_levels: "Все уровни", catalog_not_started: "Не начат", catalog_in_progress: "В процессе", catalog_completed: "Завершён", catalog_recommended: "Рекомендуем", catalog_no_results: "По этому запросу уроков нет", catalog_clear: "Сбросить фильтры" },
      en: { catalog_search: "Search lessons and goals", catalog_all_levels: "All levels", catalog_not_started: "Not started", catalog_in_progress: "In progress", catalog_completed: "Completed", catalog_recommended: "Recommended", catalog_no_results: "No lessons match this filter", catalog_clear: "Clear filters" },
      da: { catalog_search: "Søg i lektioner og mål", catalog_all_levels: "Alle niveauer", catalog_not_started: "Ikke startet", catalog_in_progress: "I gang", catalog_completed: "Fuldført", catalog_recommended: "Anbefales", catalog_no_results: "Ingen lektioner matcher filteret", catalog_clear: "Ryd filtre" },
      tr: { catalog_search: "Ders ve hedef ara", catalog_all_levels: "Tüm seviyeler", catalog_not_started: "Başlanmadı", catalog_in_progress: "Devam ediyor", catalog_completed: "Tamamlandı", catalog_recommended: "Önerilen", catalog_no_results: "Bu filtreye uygun ders yok", catalog_clear: "Filtreleri temizle" }
    };
    Object.entries(E15_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E16_UI_TRANSLATIONS = {
      ru: { finish_kicker: "ИТОГ УРОКА", finish_done: "Материал освоен", finish_progress: "Урок ещё не завершён", finish_done_body: "Ты прошёл практику и можешь двигаться дальше. Вернись к слабым местам через повторение.", finish_progress_body: "Пройди оставшиеся упражнения и сохрани письменный ответ — тогда результат будет честным.", finish_lesson_score: "результат урока", finish_quiz: "Тест", finish_answered: "отвечено: {n}", finish_writing: "Письмо", finish_saved: "сохранено", finish_not_saved: "не сохранено", finish_review: "На повторить", finish_review_hint: "разбери объяснения ниже", finish_no_errors: "ошибок нет", finish_not_finished: "сначала заверши тест", finish_review_title: "Что стоит перечитать", finish_next: "Следующий шаг", finish_course_done: "Каталог пройден", finish_next_action: "Следующий урок", finish_catalog_action: "К каталогу" },
      en: { finish_kicker: "LESSON RESULT", finish_done: "Material mastered", finish_progress: "Lesson not finished yet", finish_done_body: "You completed the practice and can move on. Revisit weak spots through review.", finish_progress_body: "Finish the remaining exercises and save your writing — then the result is honest.", finish_lesson_score: "lesson score", finish_quiz: "Quiz", finish_answered: "answered: {n}", finish_writing: "Writing", finish_saved: "saved", finish_not_saved: "not saved", finish_review: "To review", finish_review_hint: "read the explanations below", finish_no_errors: "no errors", finish_not_finished: "finish the quiz first", finish_review_title: "Worth rereading", finish_next: "Next step", finish_course_done: "Catalog completed", finish_next_action: "Next lesson", finish_catalog_action: "Back to catalog" },
      da: { finish_kicker: "LEKTIONSRESULTAT", finish_done: "Stoffet er lært", finish_progress: "Lektionen er ikke færdig", finish_done_body: "Du har gennemført øvelserne og kan gå videre. Vend tilbage til svage punkter via repetition.", finish_progress_body: "Færdiggør de sidste øvelser og gem din tekst — så er resultatet ærligt.", finish_lesson_score: "lektionsresultat", finish_quiz: "Test", finish_answered: "besvaret: {n}", finish_writing: "Skrivning", finish_saved: "gemt", finish_not_saved: "ikke gemt", finish_review: "Til repetition", finish_review_hint: "læs forklaringerne nedenfor", finish_no_errors: "ingen fejl", finish_not_finished: "færdiggør testen først", finish_review_title: "Værd at genlæse", finish_next: "Næste skridt", finish_course_done: "Kataloget er gennemført", finish_next_action: "Næste lektion", finish_catalog_action: "Til kataloget" },
      tr: { finish_kicker: "DERS SONUCU", finish_done: "Konu öğrenildi", finish_progress: "Ders henüz tamamlanmadı", finish_done_body: "Alıştırmaları tamamladın ve devam edebilirsin. Zayıf noktalara tekrarla dön.", finish_progress_body: "Kalan alıştırmaları bitir ve yazını kaydet — o zaman sonuç dürüst olur.", finish_lesson_score: "ders sonucu", finish_quiz: "Test", finish_answered: "cevaplanan: {n}", finish_writing: "Yazma", finish_saved: "kaydedildi", finish_not_saved: "kaydedilmedi", finish_review: "Tekrar edilecek", finish_review_hint: "aşağıdaki açıklamaları oku", finish_no_errors: "hata yok", finish_not_finished: "önce testi bitir", finish_review_title: "Tekrar okumaya değer", finish_next: "Sonraki adım", finish_course_done: "Katalog tamamlandı", finish_next_action: "Sonraki ders", finish_catalog_action: "Kataloğa dön" }
    };
    Object.entries(E16_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E17_UI_TRANSLATIONS = {
      ru: { home_lessons_count: "уроков", home_stories_count: "истории", home_words_count: "слово" },
      en: { home_lessons_count: "lessons", home_stories_count: "stories", home_words_count: "word" },
      da: { home_lessons_count: "lektioner", home_stories_count: "historier", home_words_count: "ord" },
      tr: { home_lessons_count: "ders", home_stories_count: "hikâye", home_words_count: "kelime" }
    };
    Object.entries(E17_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E18_UI_TRANSLATIONS = {
      ru: { market_back: "Назад к урокам", market_course: "Курс", market_kicker: "КАТАЛОГ УРОКОВ", market_title: "Каталог уроков", market_subtitle: "Готовые уроки, которые можно добавить в курс. В курсе остаются только твои уроки, а язык урока должен совпадать с языком курса.", market_open: "Открыть", market_add: "Добавить в курс", market_switch_course: "Переключить курс", market_wrong_language: "Нужен курс с этим языком", market_in_course: "Уже в курсе", market_not_in_course: "Не в курсе", market_added: "Урок добавлен в курс", market_already_added: "Этот урок уже есть в курсе" },
      en: { market_back: "Back to lessons", market_course: "Course", market_kicker: "LESSON CATALOG", market_title: "Lesson catalog", market_subtitle: "Ready-made lessons you can add to a course. The course keeps only your lessons, and the lesson language must match the course language.", market_open: "Open", market_add: "Add to course", market_switch_course: "Switch course", market_wrong_language: "Needs a course in this language", market_in_course: "Already in course", market_not_in_course: "Not in course", market_added: "Lesson added to course", market_already_added: "This lesson is already in the course" },
      da: { market_back: "Tilbage til lektioner", market_course: "Kursus", market_kicker: "LEKTIONSKATALOG", market_title: "Lektionskatalog", market_subtitle: "Færdige lektioner, som du kan føje til et kursus. Kurset beholder kun dine lektioner, og lektionssproget skal matche kursussproget.", market_open: "Åbn", market_add: "Føj til kursus", market_switch_course: "Skift kursus", market_wrong_language: "Kræver et kursus på dette sprog", market_in_course: "Allerede i kurset", market_not_in_course: "Ikke i kurset", market_added: "Lektion føjet til kurset", market_already_added: "Denne lektion findes allerede i kurset" },
      tr: { market_back: "Derslere dön", market_course: "Kurs", market_kicker: "DERS KATALOĞU", market_title: "Ders kataloğu", market_subtitle: "Kursa ekleyebileceğin hazır dersler. Kursta yalnızca senin derslerin kalır; ders dili ile kurs dili eşleşmelidir.", market_open: "Aç", market_add: "Kursa ekle", market_switch_course: "Kursu değiştir", market_wrong_language: "Bu dilde bir kurs gerekli", market_in_course: "Kursta", market_not_in_course: "Kursta değil", market_added: "Ders kursa eklendi", market_already_added: "Bu ders zaten kursta" }
    };
    Object.entries(E18_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E19_UI_TRANSLATIONS = {
      ru: { vocab_new_word: "Новое слово", vocab_word_created: "Слово добавлено." },
      en: { vocab_new_word: "New word", vocab_word_created: "Word added." },
      da: { vocab_new_word: "Nyt ord", vocab_word_created: "Ordet er tilføjet." },
      tr: { vocab_new_word: "Yeni kelime", vocab_word_created: "Kelime eklendi." }
    };
    Object.entries(E19_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    const E20_UI_TRANSLATIONS = {
      ru: { story_new: "Новая история", story_created: "История создана.", story_required: "Нужны название и текст истории.", story_title: "Название", story_text: "Текст истории", story_save: "Сохранить историю" },
      en: { story_new: "New story", story_created: "Story created.", story_required: "Title and story text are required.", story_title: "Title", story_text: "Story text", story_save: "Save story" },
      da: { story_new: "Ny historie", story_created: "Historien er oprettet.", story_required: "Titel og tekst er påkrævet.", story_title: "Titel", story_text: "Historiens tekst", story_save: "Gem historie" },
      tr: { story_new: "Yeni hikâye", story_created: "Hikâye oluşturuldu.", story_required: "Başlık ve hikâye metni gerekli.", story_title: "Başlık", story_text: "Hikâye metni", story_save: "Hikâyeyi kaydet" }
    };
    Object.entries(E20_UI_TRANSLATIONS).forEach(([language, dictionary]) => {
      Object.assign(UI_TRANSLATIONS[language], dictionary);
    });

    function t(key, vars) {
      const language = UI_LANGUAGES[state.settings.uiLanguage] ? state.settings.uiLanguage : "ru";
      const dictionary = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.ru;
      let text = dictionary[key] ?? UI_TRANSLATIONS.ru[key] ?? key;
      if (vars) {
        Object.entries(vars).forEach(([name, value]) => {
          text = text.replace(new RegExp(`\\{${name}\\}`, "g"), String(value));
        });
      }
      return text;
    }
