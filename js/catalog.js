(function () {
  "use strict";

  function normalizeText(value) {
    return String(value || "")
      .toLocaleLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeText(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatDate(value) {
    if (!value) {
      return "Date not specified";
    }
    const date = new Date(value + "T00:00:00");
    if (Number.isNaN(date.getTime())) {
      return "Date not specified";
    }
    const language = localStorage.getItem("findback.language") === "uk" ? "uk-UA" : "en-US";
    return new Intl.DateTimeFormat(language, {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  function filterFindings(findings, searchQuery, category) {
    const normalizedQuery = normalizeText(searchQuery);

    return findings.filter(function (finding) {
      const matchesCategory = category === "all" || finding.category === category;
      if (!matchesCategory) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }

      const searchableText = normalizeText([
        finding.title,
        finding.description,
        finding.category,
        finding.place
      ].join(" "));

      return searchableText.includes(normalizedQuery);
    });
  }

  function statusClass(status) {
    return status === "returned" ? "status returned" : "status";
  }

  window.FindBackCatalog = {
    escapeText: escapeText,
    formatDate: formatDate,
    filterFindings: filterFindings,
    statusClass: statusClass
  };
})();
