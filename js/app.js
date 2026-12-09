(function () {
  "use strict";

  const storage = window.FindBackStorage;
  const catalog = window.FindBackCatalog;
  const LANGUAGE_KEY = "findback.language";

  const translations = {
    en: {
      languageEyebrow: "Choose language",
      languageTitle: "Which language do you want to use?",
      languageText: "You can change the language later in the header.",
      languageLabel: "Language",
      skipLink: "Skip to main content",
      mainNavigation: "Main navigation",
      catalogNav: "Catalog",
      addFindingNav: "Add an item",
      claimsNav: "Demo review",
      catalogEyebrow: "School central catalog",
      catalogTitle: "Find a lost item",
      catalogText: "Search found items by name, keywords, or category.",
      available: "Available",
      returned: "Returned",
      successfulReturn: "Successful return",
      latestReturned: "Most recent returned item",
      searchLabel: "Search found items",
      searchPlaceholder: "For example: headphones",
      clear: "Clear",
      all: "All",
      clothing: "Clothing",
      stationery: "Stationery",
      electronics: "Electronics",
      bottles: "Bottles",
      other: "Other",
      foundItems: "Found items",
      backToCatalog: "← Back to catalog",
      whereFound: "Where found",
      dateFound: "Date found",
      whenFound: "When found",
      shift: "Shift",
      submitRequest: "Submit a request",
      alreadyReturned: "This item is already marked as returned.",
      notFound: "Found item not found.",
      nothingFound: "Nothing found",
      changeSearch: "Try changing the search or category.",
      foundItemCountOne: " found item",
      foundItemCountMany: " found items",
      approved: "Completed",
      awaitingReview: "Awaiting review",
      needsClarification: "Needs clarification",
      rejected: "Rejected",
      demoForm: "Demonstration form",
      addFindingTitle: "Add a found item",
      prototypeNotice: "This is a local prototype. The school must approve the actual right to publish findings and the moderation process.",
      nameLabel: "Name *",
      categoryLabel: "Category *",
      descriptionLabel: "Description *",
      placeLabel: "Where it was found *",
      dateLabel: "Date found *",
      shiftLabel: "Shift *",
      periodLabel: "When it was found *",
      addLocal: "Add to local catalog",
      localDemoOnly: "Local demo mode only",
      reviewRequests: "Review requests",
      claimsNotice: "A request does not confirm ownership. This demonstration is not real authorization or server-side verification.",
      findingHistory: "Found item history",
      archiveTitle: "Returned items archive",
      returnRequest: "Return request",
      closeLabel: "Close",
      demoAlias: "Demo alias *",
      aliasPlaceholder: "For example: Student 7A",
      ownershipLabel: "Brief proof of ownership *",
      descriptionPlaceholder: "Describe distinctive features of the item",
      privacyNotice: "Do not include a phone number, address, or other private information."
      ,
      chooseCategory: "Choose a category",
      chooseShift: "Choose a shift",
      chooseTime: "Choose a time",
      otherTime: "Other time",
      otherTimeLabel: "Other finding time *",
      otherTimePlaceholder: "For example: 10:30 a.m. in the hallway",
      photoLabel: "Photo of the item *",
      photoNotice: "JPEG, PNG, or WebP, up to 5 MB. The photo is stored locally only in demo mode.",
      requiredField: "This field is required.",
      invalidField: "The field is filled incorrectly.",
      completeRequired: "Complete all required fields.",
      addPhoto: "Add a photo of the found item.",
      photoType: "Choose a JPEG, PNG, or WebP photo.",
      photoSize: "The photo size cannot exceed 5 MB.",
      photoReadError: "The photo could not be read.",
      saveFindingError: "Could not save the found item to LocalStorage. Check your browser settings.",
      findingAdded: "The demo item was added to the local catalog.",
      claimUnavailable: "A request cannot be submitted for this item.",
      itemLabel: "Item:",
      claimRequired: "Complete the alias and item description.",
      claimUnavailableError: "This found item is not available for a request.",
      duplicateClaim: "There is already an active demo request for this found item.",
      saveClaimError: "Could not save the request to LocalStorage.",
      claimSent: "The request was sent to the local demo review section.",
      noClaims: "No requests yet",
      submitTestClaim: "Submit a test request from a found item's page.",
      archiveEmpty: "The archive is empty",
      archiveEmptyText: "Returned items will appear here.",
      statusUpdated: "The demo request status was updated."
      ,
      dateRangeError: "Choose a date within the past month and not later than today.",
      itemStatus: "Item status:",
      archiveItemCountOne: " item",
      archiveItemCountMany: " items"
    },
    uk: {
      languageEyebrow: "Оберіть мову",
      languageTitle: "Якою мовою ви хочете користуватися?",
      languageText: "Мову можна змінити пізніше у шапці сайту.",
      languageLabel: "Мова",
      skipLink: "Перейти до основного вмісту",
      mainNavigation: "Основна навігація",
      catalogNav: "Каталог",
      addFindingNav: "Додати знахідку",
      claimsNav: "Демо-перевірка",
      catalogEyebrow: "Центральний каталог школи",
      catalogTitle: "Знайдіть загублену річ",
      catalogText: "Шукайте знахідки за назвою, ключовими словами або категорією.",
      available: "Доступна",
      returned: "Повернена",
      successfulReturn: "Успішне повернення",
      latestReturned: "Остання повернена річ",
      searchLabel: "Пошук знахідки",
      searchPlaceholder: "Наприклад: навушники",
      clear: "Очистити",
      all: "Усі",
      clothing: "Одяг",
      stationery: "Канцелярія",
      electronics: "Електроніка",
      bottles: "Пляшки",
      other: "Інше",
      foundItems: "Знахідки",
      backToCatalog: "← До каталогу",
      whereFound: "Місце знахідки",
      dateFound: "Дата знахідки",
      whenFound: "Коли знайдено",
      shift: "Зміна",
      submitRequest: "Подати заявку",
      alreadyReturned: "Ця річ уже позначена поверненою.",
      notFound: "Знахідку не знайдено.",
      nothingFound: "Нічого не знайдено",
      changeSearch: "Спробуйте змінити запит або категорію.",
      foundItemCountOne: " знахідка",
      foundItemCountMany: " знахідок",
      approved: "Завершена",
      awaitingReview: "Очікує перевірки",
      needsClarification: "Потребує уточнення",
      rejected: "Відхилена",
      demoForm: "Демонстраційна форма",
      addFindingTitle: "Додати знахідку",
      prototypeNotice: "Це локальний прототип. Реальне право публікації знахідок і модерація потребують погодження школи.",
      nameLabel: "Назва *",
      categoryLabel: "Категорія *",
      descriptionLabel: "Опис *",
      placeLabel: "Місце знахідки *",
      dateLabel: "Дата знахідки *",
      shiftLabel: "Зміна *",
      periodLabel: "Коли знайшли річ *",
      addLocal: "Додати до локального каталогу",
      localDemoOnly: "Тільки локальний деморежим",
      reviewRequests: "Перевірка заявок",
      claimsNotice: "Заявка не підтверджує власника. Ця демонстрація не є справжньою авторизацією або серверною перевіркою.",
      findingHistory: "Історія знахідок",
      archiveTitle: "Архів повернених речей",
      returnRequest: "Заявка на повернення",
      closeLabel: "Закрити",
      demoAlias: "Демо-псевдонім *",
      aliasPlaceholder: "Наприклад: Учень 7-А",
      ownershipLabel: "Короткі ознаки власності *",
      descriptionPlaceholder: "Опишіть характерні ознаки предмета",
      privacyNotice: "Не вказуйте телефон, адресу або інші приватні дані."
      ,
      chooseCategory: "Обрати категорію",
      chooseShift: "Обрати зміну",
      chooseTime: "Обрати час знахідки",
      otherTime: "Інший час",
      otherTimeLabel: "Інший час знахідки *",
      otherTimePlaceholder: "Наприклад: о 10:30 у холі",
      photoLabel: "Фото знахідки *",
      photoNotice: "JPEG, PNG або WebP, до 5 МБ. Фото зберігається тільки локально в деморежимі.",
      requiredField: "Це поле обов'язкове.",
      invalidField: "Поле заповнено некоректно.",
      completeRequired: "Заповніть усі обов'язкові поля.",
      addPhoto: "Додайте фотографію знахідки.",
      photoType: "Оберіть фото у форматі JPEG, PNG або WebP.",
      photoSize: "Розмір фотографії не може перевищувати 5 МБ.",
      photoReadError: "Не вдалося прочитати фотографію.",
      saveFindingError: "Не вдалося зберегти знахідку в LocalStorage. Перевірте налаштування браузера.",
      findingAdded: "Демо-знахідку додано до локального каталогу.",
      claimUnavailable: "Для цієї речі заяву подати неможливо.",
      itemLabel: "Річ:",
      claimRequired: "Заповніть псевдонім і ознаки речі.",
      claimUnavailableError: "Знахідка недоступна для подання заявки.",
      duplicateClaim: "Для цієї знахідки вже є активна демонстраційна заявка.",
      saveClaimError: "Не вдалося зберегти заявку в LocalStorage.",
      claimSent: "Заявку надіслано в локальний деморозділ перевірки.",
      noClaims: "Заявок ще немає",
      submitTestClaim: "Подайте тестову заявку зі сторінки знахідки.",
      archiveEmpty: "Архів порожній",
      archiveEmptyText: "Повернені знахідки з’являться тут.",
      statusUpdated: "Статус демонстраційної заяви оновлено."
      ,
      dateRangeError: "Оберіть дату в межах останнього місяця, не пізніше сьогодні.",
      itemStatus: "Статус річі:",
      archiveItemCountOne: " річ",
      archiveItemCountMany: " речей"
    }
  };

  let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";

  function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
  }

  function localizeFinding(finding) {
    if (!finding) return finding;
    return {
      ...finding,
      title: finding["title_" + currentLanguage] || finding.title,
      description: finding["description_" + currentLanguage] || finding.description,
      place: finding["place_" + currentLanguage] || finding.place,
      foundShift: finding["foundShift_" + currentLanguage] || finding.foundShift,
      foundPeriod: finding["foundPeriod_" + currentLanguage] || finding.foundPeriod
    };
  }

  function categoryText(category) {
    return t(category);
  }

  function statusText(status) {
    if (status === "available") return t("available");
    if (status === "returned") return t("returned");
    return status;
  }

  function claimStatusText(status) {
    const keys = {
      awaiting: "awaitingReview",
      needs_clarification: "needsClarification",
      rejected: "rejected",
      completed: "approved"
    };
    return t(keys[status] || status) || status;
  }

  const elements = {
    navButtons: document.querySelectorAll("[data-view]"),
    views: document.querySelectorAll(".view"),
    searchInput: document.getElementById("search-input"),
    clearSearch: document.getElementById("clear-search"),
    categoryButtons: document.querySelectorAll("[data-category]"),
    findingsGrid: document.getElementById("findings-grid"),
    resultsCount: document.getElementById("results-count"),
    availableCount: document.getElementById("available-count"),
    returnedCount: document.getElementById("returned-count"),
    returnedHighlight: document.getElementById("returned-highlight"),
    returnedHighlightText: document.getElementById("returned-highlight-text"),
    returnedHighlightCard: document.getElementById("returned-highlight-card"),
    findingDetail: document.getElementById("finding-detail"),
    backToCatalog: document.getElementById("back-to-catalog"),
    findingForm: document.getElementById("finding-form"),
    findingFormError: document.getElementById("finding-form-error"),
    findingDate: document.getElementById("finding-date"),
    findingCategory: document.getElementById("finding-category"),
    findingShift: document.getElementById("finding-shift"),
    findingPeriod: document.getElementById("finding-period"),
    otherPeriodField: document.getElementById("other-period-field"),
    findingOtherPeriod: document.getElementById("finding-other-period"),
    findingPhoto: document.getElementById("finding-photo"),
    findingPhotoPreview: document.getElementById("finding-photo-preview"),
    claimDialog: document.getElementById("claim-dialog"),
    closeClaimDialog: document.getElementById("close-claim-dialog"),
    claimForm: document.getElementById("claim-form"),
    claimFindingId: document.getElementById("claim-finding-id"),
    claimFindingName: document.getElementById("claim-finding-name"),
    claimFormError: document.getElementById("claim-form-error"),
    claimsList: document.getElementById("claims-list"),
    archiveList: document.getElementById("archive-list"),
    archiveCount: document.getElementById("archive-count"),
    toast: document.getElementById("toast"),
    languageDialog: document.getElementById("language-dialog"),
    languageSelect: document.getElementById("language-select")
  };

  let selectedCategory = "all";
  let toastTimer;

  function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function configureFindingDateLimits() {
    if (!elements.findingDate) {
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const oneMonthAgo = new Date(today);
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    elements.findingDate.min = formatDateForInput(oneMonthAgo);
    elements.findingDate.max = formatDateForInput(today);
  }

  function showToast(message) {
    if (!elements.toast) {
      return;
    }
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(function () {
      elements.toast.classList.remove("is-visible");
    }, 3200);
  }

  function applyLanguage(language) {
    currentLanguage = language === "uk" ? "uk" : "en";
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    document.documentElement.lang = currentLanguage;
    if (elements.languageSelect) {
      elements.languageSelect.value = currentLanguage;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      node.setAttribute("aria-label", t(node.dataset.i18nAria));
    });
    document.querySelectorAll("[data-category]").forEach(function (button) {
      if (button.dataset.category) {
        const key = button.dataset.category;
        button.textContent = t(key);
      }
    });

    const categoryLabels = currentLanguage === "uk"
      ? { Clothing: "Одяг", Stationery: "Канцелярія", Electronics: "Електроніка", Bottles: "Пляшки", Other: "Інше" }
      : { Clothing: "Clothing", Stationery: "Stationery", Electronics: "Electronics", Bottles: "Bottles", Other: "Other" };
    document.querySelectorAll("#finding-category option").forEach(function (option) {
      if (categoryLabels[option.value]) option.textContent = categoryLabels[option.value];
    });

    if (elements.findingShift) {
      elements.findingShift.options[0].textContent = currentLanguage === "uk" ? "Обрати зміну" : "Choose a shift";
      elements.findingShift.options[1].textContent = currentLanguage === "uk" ? "1 зміна" : "1st shift";
      elements.findingShift.options[2].textContent = currentLanguage === "uk" ? "2 зміна" : "2nd shift";
    }

    if (elements.findingCategory) {
      elements.findingCategory.options[0].textContent = t("chooseCategory");
    }
    if (elements.findingPeriod) {
      const periodLabels = currentLanguage === "uk"
        ? ["Обрати час знахідки", "На перерві", "Між першим і другим уроком", "Між другим і третім уроком", "Між третім і четвертим уроком", "Між четвертим і п'ятим уроком", "Між п'ятим і шостим уроком", "Між шостим і сьомим уроком", "Між сьомим і восьмим уроком", "Після уроків", "Інший час"]
        : ["Choose a time", "During break", "Between 1st and 2nd period", "Between 2nd and 3rd period", "Between 3rd and 4th period", "Between 4th and 5th period", "Between 5th and 6th period", "Between 6th and 7th period", "Between 7th and 8th period", "After school", "Other time"];
      Array.from(elements.findingPeriod.options).forEach(function (option, index) {
        if (periodLabels[index]) option.textContent = periodLabels[index];
      });
    }

    renderFindings();
    if (!document.getElementById("claims-view").hidden) {
      renderClaims();
      renderArchive();
    }
  }

  function showView(viewName) {
    elements.views.forEach(function (view) {
      view.hidden = true;
    });

    const view = document.getElementById(viewName + "-view");
    if (view) {
      view.hidden = false;
    }

    elements.navButtons.forEach(function (button) {
      button.classList.toggle("is-active", button.dataset.view === viewName);
    });

    if (viewName === "claims") {
      renderClaims();
      renderArchive();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFindings() {
    const findings = storage.getFindings().map(localizeFinding);
    const availableCount = findings.filter(function (finding) {
      return finding.status === "available";
    }).length;
    const returnedCount = findings.filter(function (finding) {
      return finding.status === "returned";
    }).length;

    if (elements.availableCount) {
      elements.availableCount.textContent = String(availableCount);
    }
    if (elements.returnedCount) {
      elements.returnedCount.textContent = String(returnedCount);
    }
    renderReturnedHighlight(findings);

    const filtered = catalog.filterFindings(
      findings,
      elements.searchInput ? elements.searchInput.value : "",
      selectedCategory
    );

    if (!elements.findingsGrid) {
      return;
    }

    elements.resultsCount.textContent = filtered.length
      + (filtered.length === 1 ? t("foundItemCountOne") : t("foundItemCountMany"));

    if (!filtered.length) {
      elements.findingsGrid.innerHTML =
        '<div class="empty-state"><h3>' + t("nothingFound") + '</h3><p>' + t("changeSearch") + '</p></div>';
      return;
    }

    elements.findingsGrid.innerHTML = filtered.map(function (finding) {
      return [
        '<article class="finding-card' + (finding.status === "returned" ? " is-returned" : "") + '">',
        '  <button class="finding-card-button" type="button" data-finding-id="',
        catalog.escapeText(finding.id),
        '" aria-label="Open ', catalog.escapeText(finding.title), '">',
        '    <div class="finding-photo">',
        '      <img src="', catalog.escapeText(finding.photo || "assets/images/placeholder.svg"), '" alt="',
        catalog.escapeText(finding.title),
        '" loading="lazy">',
        '    </div>',
        '    <div class="finding-card-content">',
        '      <h3>', catalog.escapeText(finding.title), '</h3>',
        '      <p>', catalog.escapeText(categoryText(finding.category)), '</p>',
        '      <span class="', catalog.statusClass(finding.status), '">',
        catalog.escapeText(statusText(finding.status)),
        '</span>',
        '    </div>',
        '  </button>',
        '</article>'
      ].join("");
    }).join("");
  }

  function renderReturnedHighlight(findings) {
    if (!elements.returnedHighlight) {
      return;
    }

    const returnedFindings = findings.filter(function (finding) {
      return finding.status === "returned";
    });

    if (!returnedFindings.length) {
      elements.returnedHighlight.hidden = true;
      return;
    }

    const latestFinding = returnedFindings.find(function (finding) {
      return finding.returnedAt;
    }) || returnedFindings[0];

    elements.returnedHighlight.hidden = false;
    elements.returnedHighlightText.textContent =
      latestFinding.title + " was returned to its owner. The catalog records successful returns.";
    elements.returnedHighlightCard.innerHTML = [
      '<img src="', catalog.escapeText(latestFinding.photo || "assets/images/placeholder.svg"), '" alt="',
      catalog.escapeText(latestFinding.title),
      '">',
      '<div>',
      '  <strong>', catalog.escapeText(latestFinding.title), '</strong>',
      '  <span>', catalog.escapeText(latestFinding.category), '</span>',
      '</div>'
    ].join("");
  }

  function renderFindingDetail(findingId) {
    const finding = storage.getFindings().find(function (item) {
      return item.id === findingId;
    });

    if (!finding) {
      showView("catalog");
      showToast(t("notFound"));
      return;
    }

    elements.findingDetail.innerHTML = [
      '<div class="finding-detail-photo">',
      '  <img src="', catalog.escapeText(finding.photo || "assets/images/placeholder.svg"), '" alt="',
      catalog.escapeText(finding.title),
      '">',
      '</div>',
      '<div class="finding-detail-content">',
      '  <p class="eyebrow">', catalog.escapeText(categoryText(finding.category)), '</p>',
      '  <h1 id="finding-title">', catalog.escapeText(finding.title), '</h1>',
      '  <p>', catalog.escapeText(finding.description), '</p>',
      '  <dl class="detail-meta">',
      '    <div><dt>Where found</dt><dd>',
      catalog.escapeText(finding.place),
      '</dd></div>',
      '    <div><dt>Date found</dt><dd>',
      catalog.escapeText(catalog.formatDate(finding.foundDate)),
      '</dd></div>',
      '    <div><dt>When found</dt><dd>',
      catalog.escapeText(finding.foundPeriod || "Time not specified"),
      '</dd></div>',
      '    <div><dt>Shift</dt><dd>',
      catalog.escapeText(finding.foundShift || "Not specified"),
      '</dd></div>',
      '  </dl>',
      '  <p><span class="', catalog.statusClass(finding.status), '">',
      catalog.escapeText(statusText(finding.status)),
      '</span></p>',
      finding.status === "available"
        ? '  <button class="button button-primary" type="button" data-open-claim="' + catalog.escapeText(finding.id) + '">Submit a request</button>'
        : '  <p>This item is already marked as returned.</p>',
      '</div>'
    ].join("");

    showView("finding");
  }

  function setFieldError(field, message) {
    if (!field) {
      return;
    }
    field.setAttribute("aria-invalid", "true");
    field.setCustomValidity(message || t("invalidField"));
  }

  function clearFieldErrors(form) {
    form.querySelectorAll("[aria-invalid]").forEach(function (field) {
      field.removeAttribute("aria-invalid");
      field.setCustomValidity("");
    });
  }

  function validateFindingForm() {
    clearFieldErrors(elements.findingForm);
    let valid = true;

    elements.findingForm.querySelectorAll("[required]").forEach(function (field) {
      if (!field.value.trim()) {
        setFieldError(field, t("requiredField"));
        valid = false;
      }
    });

    const dateField = elements.findingDate;
    if (dateField && dateField.value) {
      const selectedDate = new Date(dateField.value + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const oneMonthAgo = new Date(today);
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

      if (selectedDate < oneMonthAgo || selectedDate > today) {
        setFieldError(dateField, t("dateRangeError"));
        valid = false;
      }
    }

    if (elements.findingPeriod && elements.findingPeriod.value === "Other time") {
      if (!elements.findingOtherPeriod.value.trim()) {
        setFieldError(elements.findingOtherPeriod, "Specify the finding time.");
        valid = false;
      }
    }

    const photoFile = elements.findingPhoto ? elements.findingPhoto.files[0] : null;
    if (!photoFile) {
      setFieldError(elements.findingPhoto, t("addPhoto"));
      valid = false;
    } else {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(photoFile.type)) {
        setFieldError(elements.findingPhoto, t("photoType"));
        valid = false;
      }
      if (photoFile.size > 5 * 1024 * 1024) {
        setFieldError(elements.findingPhoto, t("photoSize"));
        valid = false;
      }
    }

    return valid;
  }

  function updateOtherPeriodField() {
    const isOther = elements.findingPeriod && elements.findingPeriod.value === "Other time";
    elements.otherPeriodField.hidden = !isOther;

    if (isOther) {
      elements.findingOtherPeriod.required = true;
    } else {
      elements.findingOtherPeriod.required = false;
      elements.findingOtherPeriod.value = "";
      elements.findingOtherPeriod.removeAttribute("aria-invalid");
      elements.findingOtherPeriod.setCustomValidity("");
    }
  }

  function updatePhotoPreview() {
    const photoFile = elements.findingPhoto.files[0];
    if (!photoFile) {
      elements.findingPhotoPreview.hidden = true;
      elements.findingPhotoPreview.removeAttribute("src");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(photoFile.type) || photoFile.size > 5 * 1024 * 1024) {
      elements.findingPhotoPreview.hidden = true;
      setFieldError(elements.findingPhoto, photoFile.size > 5 * 1024 * 1024
        ? t("photoSize")
        : t("photoType"));
      return;
    }

    const reader = new FileReader();
    reader.onload = function () {
      elements.findingPhotoPreview.src = reader.result;
      elements.findingPhotoPreview.hidden = false;
      elements.findingPhoto.removeAttribute("aria-invalid");
      elements.findingPhoto.setCustomValidity("");
    };
    reader.onerror = function () {
      setFieldError(elements.findingPhoto, t("photoReadError"));
    };
    reader.readAsDataURL(photoFile);
  }

  function handleFindingSubmitCorrect(event) {
    event.preventDefault();
    elements.findingFormError.textContent = "";

    if (!validateFindingForm()) {
      elements.findingFormError.textContent = t("completeRequired");
      const invalidField = elements.findingForm.querySelector('[aria-invalid="true"]');
      if (invalidField) {
        invalidField.focus();
      }
      return;
    }

    const formData = new FormData(elements.findingForm);
    const title = String(formData.get("title")).trim();
    const description = String(formData.get("description")).trim();
    const category = String(formData.get("category")).toLowerCase();
    const place = String(formData.get("place")).trim();
    const foundDate = String(formData.get("foundDate"));
    const foundShift = String(formData.get("foundShift"));
    const selectedPeriod = String(formData.get("foundPeriod"));
    const foundPeriod = selectedPeriod === "Other time"
      ? String(formData.get("otherFoundPeriod")).trim()
      : selectedPeriod;
    const photoFile = elements.findingPhoto.files[0];

    const findings = storage.getFindings();
    findings.unshift({
      id: "finding-" + Date.now(),
      title: title,
      description: description,
      category: category,
      place: place,
      foundDate: foundDate,
      foundShift: foundShift,
      foundPeriod: foundPeriod,
      status: "available",
      icon: "📦",
      photo: elements.findingPhotoPreview.src || "assets/images/placeholder.svg",
      demoOnly: true
    });

    if (!storage.saveFindings(findings)) {
      elements.findingFormError.textContent =
        t("saveFindingError");
      return;
    }

    elements.findingForm.reset();
    updateOtherPeriodField();
    if (elements.findingPhotoPreview) {
      elements.findingPhotoPreview.removeAttribute("src");
      elements.findingPhotoPreview.hidden = true;
    }
    elements.findingFormError.textContent = "";
    showToast(t("findingAdded"));
    renderFindings();
    showView("catalog");
  }

  function openClaimDialog(findingId) {
    const finding = storage.getFindings().find(function (item) {
      return item.id === findingId;
    });
    if (!finding || finding.status !== "available") {
      showToast(t("claimUnavailable"));
      return;
    }

    elements.claimFindingId.value = finding.id;
    elements.claimFindingName.textContent = t("itemLabel") + " " + localizeFinding(finding).title;
    elements.claimForm.reset();
    elements.claimFindingId.value = finding.id;
    elements.claimFormError.textContent = "";
    clearFieldErrors(elements.claimForm);

    if (typeof elements.claimDialog.showModal === "function") {
      elements.claimDialog.showModal();
    }
  }

  function handleClaimSubmit(event) {
    event.preventDefault();
    elements.claimFormError.textContent = "";
    clearFieldErrors(elements.claimForm);

    let valid = true;
    elements.claimForm.querySelectorAll("[required]").forEach(function (field) {
      if (!field.value.trim()) {
        setFieldError(field, t("requiredField"));
        valid = false;
      }
    });

    if (!valid) {
      elements.claimFormError.textContent = t("claimRequired");
      const invalidField = elements.claimForm.querySelector('[aria-invalid="true"]');
      if (invalidField) {
        invalidField.focus();
      }
      return;
    }

    const findingId = elements.claimFindingId.value;
    const finding = storage.getFindings().find(function (item) {
      return item.id === findingId;
    });
    if (!finding || finding.status !== "available") {
      elements.claimFormError.textContent = t("claimUnavailableError");
      return;
    }

    const formData = new FormData(elements.claimForm);
    const alias = String(formData.get("alias")).trim();
    const description = String(formData.get("description")).trim();

    const claims = storage.getClaims();
    const duplicate = claims.find(function (claim) {
      return claim.findingId === findingId
        && claim.status !== "rejected"
        && claim.status !== "completed";
    });
    if (duplicate) {
      elements.claimFormError.textContent =
        t("duplicateClaim");
      return;
    }

    claims.unshift({
      id: "claim-" + Date.now(),
      findingId: findingId,
      findingTitle: finding.title,
      alias: alias,
      description: description,
      status: "awaiting",
      createdAt: new Date().toISOString()
    });

    if (!storage.saveClaims(claims)) {
      elements.claimFormError.textContent =
        t("saveClaimError");
      return;
    }

    elements.claimDialog.close();
    showToast(t("claimSent"));
  }

  function renderClaims() {
    const claims = storage.getClaims();
    const findings = storage.getFindings();

    if (!claims.length) {
      elements.claimsList.innerHTML =
        '<div class="empty-state"><h3>' + t("noClaims") + '</h3><p>' + t("submitTestClaim") + '</p></div>';
      return;
    }

    elements.claimsList.innerHTML = claims.map(function (claim) {
      const finding = findings.find(function (item) {
        return item.id === claim.findingId;
      });

      const actions = claim.status === "awaiting"
        ? [
            '<button class="button button-secondary" type="button" data-claim-action="clarify" data-claim-id="' + catalog.escapeText(claim.id) + '">Needs clarification</button>',
            '<button class="button button-secondary" type="button" data-claim-action="reject" data-claim-id="' + catalog.escapeText(claim.id) + '">Reject</button>',
            '<button class="button button-primary" type="button" data-claim-action="approve" data-claim-id="' + catalog.escapeText(claim.id) + '">Approve handover</button>'
          ].join("")
        : "";

      return [
        '<article class="claim-card">',
        '  <div class="claim-card-header">',
        '    <div>',
        '      <h2>', catalog.escapeText(claim.findingTitle), '</h2>',
        '      <p>Demo claimant: ', catalog.escapeText(claim.alias), '</p>',
        '    </div>',
        '    <span class="status">', catalog.escapeText(claimStatusText(claim.status)), '</span>',
        '  </div>',
        '  <p>', catalog.escapeText(claim.description), '</p>',
        finding
          ? '  <p>' + t("itemStatus") + ' ' + catalog.escapeText(statusText(finding.status)) + '</p>'
          : "",
        '  <div class="claim-actions">', actions, '</div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function renderArchive() {
    const findings = storage.getFindings();
    const returnedFindings = findings.filter(function (finding) {
      return finding.status === "returned";
    });

    if (!elements.archiveList) {
      return;
    }

    elements.archiveCount.textContent = returnedFindings.length + " "
      + (returnedFindings.length === 1 ? t("archiveItemCountOne") : t("archiveItemCountMany"));

    if (!returnedFindings.length) {
      elements.archiveList.innerHTML =
        '<div class="empty-state"><h3>' + t("archiveEmpty") + '</h3><p>' + t("archiveEmptyText") + '</p></div>';
      return;
    }

    elements.archiveList.innerHTML = returnedFindings.map(function (finding) {
      return [
        '<article class="archive-card">',
        '  <img src="', catalog.escapeText(finding.photo || "assets/images/placeholder.svg"), '" alt="',
        catalog.escapeText(finding.title),
        '" loading="lazy">',
        '  <div class="archive-card-content">',
        '    <p class="eyebrow">', catalog.escapeText(categoryText(finding.category)), '</p>',
        '    <h3>', catalog.escapeText(finding.title), '</h3>',
        '    <p>', catalog.escapeText(finding.place), '</p>',
        '    <span class="status returned">' + catalog.escapeText(t("returned")) + '</span>',
        '  </div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function handleClaimAction(button) {
    const claimId = button.dataset.claimId;
    const action = button.dataset.claimAction;
    const claims = storage.getClaims();
    const claim = claims.find(function (item) {
      return item.id === claimId;
    });
    if (!claim) {
      return;
    }

    if (action === "clarify") {
      claim.status = "needs_clarification";
    }
    if (action === "reject") {
      claim.status = "rejected";
    }
    if (action === "approve") {
      const confirmed = window.confirm(
        "Confirm the manually verified handover? This will change the found item's status to \"Returned\"."
      );
      if (!confirmed) {
        return;
      }

      claim.status = "completed";
      const findings = storage.getFindings();
      const finding = findings.find(function (item) {
        return item.id === claim.findingId;
      });
      if (finding) {
        finding.status = "Returned";
        finding.returnedAt = new Date().toISOString();
        storage.saveFindings(findings);
      }
    }

    storage.saveClaims(claims);
    renderClaims();
    renderArchive();
    renderFindings();
    showToast(t("statusUpdated"));
  }

  function bindEvents() {
    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyLanguage(button.dataset.language);
        if (elements.languageDialog && elements.languageDialog.open) {
          elements.languageDialog.close();
        }
      });
    });
    if (elements.languageSelect) {
      elements.languageSelect.addEventListener("change", function () {
        applyLanguage(elements.languageSelect.value);
      });
    }

    document.addEventListener("error", function (event) {
      if (event.target instanceof HTMLImageElement) {
        event.target.onerror = null;
        event.target.src = "assets/images/placeholder.svg";
      }
    }, true);

    elements.findingPeriod.addEventListener("change", updateOtherPeriodField);
    elements.findingPhoto.addEventListener("change", updatePhotoPreview);
    updateOtherPeriodField();

    [elements.findingForm, elements.claimForm].forEach(function (form) {
      form.querySelectorAll("input, select, textarea").forEach(function (field) {
        field.addEventListener("input", function () {
          if (field.value.trim()) {
            field.removeAttribute("aria-invalid");
            field.setCustomValidity("");
          }
        });
        field.addEventListener("change", function () {
          if (field.value.trim()) {
            field.removeAttribute("aria-invalid");
            field.setCustomValidity("");
          }
        });
      });
    });

    elements.navButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        showView(button.dataset.view);
      });
    });

    elements.searchInput.addEventListener("input", renderFindings);
    elements.clearSearch.addEventListener("click", function () {
      elements.searchInput.value = "";
      selectedCategory = "all";
      elements.categoryButtons.forEach(function (button) {
        button.classList.toggle("is-active", button.dataset.category === "all");
      });
      renderFindings();
      elements.searchInput.focus();
    });

    elements.categoryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        selectedCategory = button.dataset.category;
        elements.categoryButtons.forEach(function (item) {
          item.classList.toggle("is-active", item === button);
        });
        renderFindings();
      });
    });

    elements.findingsGrid.addEventListener("click", function (event) {
      const cardButton = event.target.closest("[data-finding-id]");
      if (cardButton) {
        renderFindingDetail(cardButton.dataset.findingId);
      }
    });

    elements.findingDetail.addEventListener("click", function (event) {
      const claimButton = event.target.closest("[data-open-claim]");
      if (claimButton) {
        openClaimDialog(claimButton.dataset.openClaim);
      }
    });

    elements.backToCatalog.addEventListener("click", function () {
      showView("catalog");
      renderFindings();
    });

    elements.findingForm.addEventListener("submit", handleFindingSubmitCorrect);
    elements.claimForm.addEventListener("submit", handleClaimSubmit);

    elements.closeClaimDialog.addEventListener("click", function () {
      elements.claimDialog.close();
    });

    elements.claimsList.addEventListener("click", function (event) {
      const actionButton = event.target.closest("[data-claim-action]");
      if (actionButton) {
        handleClaimAction(actionButton);
      }
    });
  }

  function init() {
    const languageWasChosen = Boolean(localStorage.getItem(LANGUAGE_KEY));
    applyLanguage(currentLanguage);
    configureFindingDateLimits();
    bindEvents();
    renderFindings();
    showView("catalog");
    if (!languageWasChosen && elements.languageDialog) {
      if (typeof elements.languageDialog.showModal === "function") {
        elements.languageDialog.showModal();
      }
    }
  }

  init();
})();
