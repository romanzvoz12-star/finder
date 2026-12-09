(function () {
  "use strict";

  const storage = window.FindBackStorage;
  const catalog = window.FindBackCatalog;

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
    toast: document.getElementById("toast")
  };

  let selectedCategory = "Усі";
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
    const findings = storage.getFindings();
    const availableCount = findings.filter(function (finding) {
      return finding.status === "Доступна";
    }).length;
    const returnedCount = findings.filter(function (finding) {
      return finding.status === "Повернена";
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

    elements.resultsCount.textContent = filtered.length + " "
      + (filtered.length === 1 ? "знахідка" : "знахідок");

    if (!filtered.length) {
      elements.findingsGrid.innerHTML =
        '<div class="empty-state"><h3>Нічого не знайдено</h3><p>Спробуйте змінити запит або категорію.</p></div>';
      return;
    }

    elements.findingsGrid.innerHTML = filtered.map(function (finding) {
      return [
        '<article class="finding-card' + (finding.status === "Повернена" ? " is-returned" : "") + '">',
        '  <button class="finding-card-button" type="button" data-finding-id="',
        catalog.escapeText(finding.id),
        '" aria-label="Відкрити ', catalog.escapeText(finding.title), '">',
        '    <div class="finding-photo">',
        '      <img src="', catalog.escapeText(finding.photo || "assets/images/placeholder.svg"), '" alt="',
        catalog.escapeText(finding.title),
        '" loading="lazy">',
        '    </div>',
        '    <div class="finding-card-content">',
        '      <h3>', catalog.escapeText(finding.title), '</h3>',
        '      <p>', catalog.escapeText(finding.category), '</p>',
        '      <span class="', catalog.statusClass(finding.status), '">',
        catalog.escapeText(finding.status),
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
      return finding.status === "Повернена";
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
      latestFinding.title + " повернено власнику. Каталог зберігає інформацію про успішне повернення.";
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
      showToast("Знахідку не знайдено.");
      return;
    }

    elements.findingDetail.innerHTML = [
      '<div class="finding-detail-photo">',
      '  <img src="', catalog.escapeText(finding.photo || "assets/images/placeholder.svg"), '" alt="',
      catalog.escapeText(finding.title),
      '">',
      '</div>',
      '<div class="finding-detail-content">',
      '  <p class="eyebrow">', catalog.escapeText(finding.category), '</p>',
      '  <h1 id="finding-title">', catalog.escapeText(finding.title), '</h1>',
      '  <p>', catalog.escapeText(finding.description), '</p>',
      '  <dl class="detail-meta">',
      '    <div><dt>Місце знахідки</dt><dd>',
      catalog.escapeText(finding.place),
      '</dd></div>',
      '    <div><dt>Дата знахідки</dt><dd>',
      catalog.escapeText(catalog.formatDate(finding.foundDate)),
      '</dd></div>',
      '    <div><dt>Коли знайдено</dt><dd>',
      catalog.escapeText(finding.foundPeriod || "Час не вказано"),
      '</dd></div>',
      '    <div><dt>Зміна</dt><dd>',
      catalog.escapeText(finding.foundShift || "Не вказано"),
      '</dd></div>',
      '  </dl>',
      '  <p><span class="', catalog.statusClass(finding.status), '">',
      catalog.escapeText(finding.status),
      '</span></p>',
      finding.status === "Доступна"
        ? '  <button class="button button-primary" type="button" data-open-claim="' + catalog.escapeText(finding.id) + '">Подати заявку</button>'
        : '  <p>Ця річ уже позначена поверненою.</p>',
      '</div>'
    ].join("");

    showView("finding");
  }

  function setFieldError(field, message) {
    if (!field) {
      return;
    }
    field.setAttribute("aria-invalid", "true");
    field.setCustomValidity(message || "Поле заповнено некоректно.");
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
        setFieldError(field, "Це поле обов'язкове.");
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
        setFieldError(dateField, "Оберіть дату в межах останнього місяця, не пізніше сьогодні.");
        valid = false;
      }
    }

    if (elements.findingPeriod && elements.findingPeriod.value === "Інший час") {
      if (!elements.findingOtherPeriod.value.trim()) {
        setFieldError(elements.findingOtherPeriod, "Укажіть власний час знахідки.");
        valid = false;
      }
    }

    const photoFile = elements.findingPhoto ? elements.findingPhoto.files[0] : null;
    if (!photoFile) {
      setFieldError(elements.findingPhoto, "Додайте фотографію знахідки.");
      valid = false;
    } else {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(photoFile.type)) {
        setFieldError(elements.findingPhoto, "Оберіть фото у форматі JPEG, PNG або WebP.");
        valid = false;
      }
      if (photoFile.size > 5 * 1024 * 1024) {
        setFieldError(elements.findingPhoto, "Розмір фотографії не може перевищувати 5 МБ.");
        valid = false;
      }
    }

    return valid;
  }

  function updateOtherPeriodField() {
    const isOther = elements.findingPeriod && elements.findingPeriod.value === "Інший час";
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
        ? "Розмір фотографії не може перевищувати 5 МБ."
        : "Оберіть фото у форматі JPEG, PNG або WebP.");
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
      setFieldError(elements.findingPhoto, "Не вдалося прочитати фотографію.");
    };
    reader.readAsDataURL(photoFile);
  }

  function handleFindingSubmitCorrect(event) {
    event.preventDefault();
    elements.findingFormError.textContent = "";

    if (!validateFindingForm()) {
      elements.findingFormError.textContent = "Заповніть усі обов'язкові поля.";
      const invalidField = elements.findingForm.querySelector('[aria-invalid="true"]');
      if (invalidField) {
        invalidField.focus();
      }
      return;
    }

    const formData = new FormData(elements.findingForm);
    const title = String(formData.get("title")).trim();
    const description = String(formData.get("description")).trim();
    const category = String(formData.get("category"));
    const place = String(formData.get("place")).trim();
    const foundDate = String(formData.get("foundDate"));
    const foundShift = String(formData.get("foundShift"));
    const selectedPeriod = String(formData.get("foundPeriod"));
    const foundPeriod = selectedPeriod === "Інший час"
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
      status: "Доступна",
      icon: "📦",
      photo: elements.findingPhotoPreview.src || "assets/images/placeholder.svg",
      demoOnly: true
    });

    if (!storage.saveFindings(findings)) {
      elements.findingFormError.textContent =
        "Не вдалося зберегти знахідку в LocalStorage. Перевірте налаштування браузера.";
      return;
    }

    elements.findingForm.reset();
    updateOtherPeriodField();
    if (elements.findingPhotoPreview) {
      elements.findingPhotoPreview.removeAttribute("src");
      elements.findingPhotoPreview.hidden = true;
    }
    elements.findingFormError.textContent = "";
    showToast("Демо-знахідку додано до локального каталогу.");
    renderFindings();
    showView("catalog");
  }

  function openClaimDialog(findingId) {
    const finding = storage.getFindings().find(function (item) {
      return item.id === findingId;
    });
    if (!finding || finding.status !== "Доступна") {
      showToast("Для цієї речі заяву подати неможливо.");
      return;
    }

    elements.claimFindingId.value = finding.id;
    elements.claimFindingName.textContent = "Річ: " + finding.title;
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
        setFieldError(field, "Це поле обов'язкове.");
        valid = false;
      }
    });

    if (!valid) {
      elements.claimFormError.textContent = "Заповніть псевдонім і ознаки річі.";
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
    if (!finding || finding.status !== "Доступна") {
      elements.claimFormError.textContent = "Знахідка недоступна для подання заявки.";
      return;
    }

    const formData = new FormData(elements.claimForm);
    const alias = String(formData.get("alias")).trim();
    const description = String(formData.get("description")).trim();

    const claims = storage.getClaims();
    const duplicate = claims.find(function (claim) {
      return claim.findingId === findingId
        && claim.status !== "Відхилена"
        && claim.status !== "Завершена";
    });
    if (duplicate) {
      elements.claimFormError.textContent =
        "Для цієї знахідки вже є активна демонстраційна заявка.";
      return;
    }

    claims.unshift({
      id: "claim-" + Date.now(),
      findingId: findingId,
      findingTitle: finding.title,
      alias: alias,
      description: description,
      status: "Очікує перевірки",
      createdAt: new Date().toISOString()
    });

    if (!storage.saveClaims(claims)) {
      elements.claimFormError.textContent =
        "Не вдалося зберегти заявку в LocalStorage.";
      return;
    }

    elements.claimDialog.close();
    showToast("Заявку надіслано в локальний деморозділ перевірки.");
  }

  function renderClaims() {
    const claims = storage.getClaims();
    const findings = storage.getFindings();

    if (!claims.length) {
      elements.claimsList.innerHTML =
        '<div class="empty-state"><h3>Заявок ще немає</h3><p>Подайте тестову заявку зі сторінки знахідки.</p></div>';
      return;
    }

    elements.claimsList.innerHTML = claims.map(function (claim) {
      const finding = findings.find(function (item) {
        return item.id === claim.findingId;
      });

      const actions = claim.status === "Очікує перевірки"
        ? [
            '<button class="button button-secondary" type="button" data-claim-action="clarify" data-claim-id="' + catalog.escapeText(claim.id) + '">Потребує уточнення</button>',
            '<button class="button button-secondary" type="button" data-claim-action="reject" data-claim-id="' + catalog.escapeText(claim.id) + '">Відхилити</button>',
            '<button class="button button-primary" type="button" data-claim-action="approve" data-claim-id="' + catalog.escapeText(claim.id) + '">Підтвердити видачу</button>'
          ].join("")
        : "";

      return [
        '<article class="claim-card">',
        '  <div class="claim-card-header">',
        '    <div>',
        '      <h2>', catalog.escapeText(claim.findingTitle), '</h2>',
        '      <p>Демо-заявник: ', catalog.escapeText(claim.alias), '</p>',
        '    </div>',
        '    <span class="status">', catalog.escapeText(claim.status), '</span>',
        '  </div>',
        '  <p>', catalog.escapeText(claim.description), '</p>',
        finding
          ? '  <p>Статус річі: ' + catalog.escapeText(finding.status) + '</p>'
          : "",
        '  <div class="claim-actions">', actions, '</div>',
        '</article>'
      ].join("");
    }).join("");
  }

  function renderArchive() {
    const findings = storage.getFindings();
    const returnedFindings = findings.filter(function (finding) {
      return finding.status === "Повернена";
    });

    if (!elements.archiveList) {
      return;
    }

    elements.archiveCount.textContent = returnedFindings.length + " "
      + (returnedFindings.length === 1 ? "річ" : "речей");

    if (!returnedFindings.length) {
      elements.archiveList.innerHTML =
        '<div class="empty-state"><h3>Архів порожній</h3><p>Повернені знахідки з’являться тут.</p></div>';
      return;
    }

    elements.archiveList.innerHTML = returnedFindings.map(function (finding) {
      return [
        '<article class="archive-card">',
        '  <img src="', catalog.escapeText(finding.photo || "assets/images/placeholder.svg"), '" alt="',
        catalog.escapeText(finding.title),
        '" loading="lazy">',
        '  <div class="archive-card-content">',
        '    <p class="eyebrow">', catalog.escapeText(finding.category), '</p>',
        '    <h3>', catalog.escapeText(finding.title), '</h3>',
        '    <p>', catalog.escapeText(finding.place), '</p>',
        '    <span class="status returned">Повернена</span>',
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
      claim.status = "Потребує уточнення";
    }
    if (action === "reject") {
      claim.status = "Відхилена";
    }
    if (action === "approve") {
      const confirmed = window.confirm(
        "Підтвердити вручну перевірену видачу? Ця дія змінить статус знахідки на «Повернена»."
      );
      if (!confirmed) {
        return;
      }

      claim.status = "Завершена";
      const findings = storage.getFindings();
      const finding = findings.find(function (item) {
        return item.id === claim.findingId;
      });
      if (finding) {
        finding.status = "Повернена";
        finding.returnedAt = new Date().toISOString();
        storage.saveFindings(findings);
      }
    }

    storage.saveClaims(claims);
    renderClaims();
    renderArchive();
    renderFindings();
    showToast("Статус демонстраційної заяви оновлено.");
  }

  function bindEvents() {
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
      selectedCategory = "Усі";
      elements.categoryButtons.forEach(function (button) {
        button.classList.toggle("is-active", button.dataset.category === "Усі");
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
    configureFindingDateLimits();
    bindEvents();
    renderFindings();
    showView("catalog");
  }

  init();
})();
