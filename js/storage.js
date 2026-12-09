(function () {
  "use strict";

  const FINDINGS_KEY = "findback.findings.v1";
  const CLAIMS_KEY = "findback.claims.v1";
  const LOST_REPORTS_KEY = "findback.lostReports.v1";

  const seedFindings = [
    {
      id: "finding-1",
      title_en: "Gray headphones",
      title_uk: "Сірі навушники",
      title: "Gray headphones",
      description_en: "Wireless headphones in a blue case. The casing has a small scratch.",
      description_uk: "Бездротові навушники в синьому чохлі. На корпусі є невеликий слід подряпини.",
      description: "Wireless headphones in a blue case. The casing has a small scratch.",
      category: "electronics",
      place_en: "Hallway near room 204",
      place_uk: "Коридор біля кабінету 204",
      place: "Hallway near room 204",
      foundDate: "2026-11-28",
      foundShift: "1st shift",
      foundShift_uk: "1 зміна",
      foundPeriod: "Between 3rd and 4th period",
      foundPeriod_uk: "Між третім і четвертим уроком",
      status: "available",
      photo: "assets/images/headphones.jpg",
      icon: "🎧"
    },
    {
      id: "finding-2",
      title_en: "Green bottle",
      title_uk: "Зелена пляшка",
      title: "Green bottle",
      description_en: "Bottle with a metal lid and a leaf-shaped sticker.",
      description_uk: "Пляшка з металевою кришкою та наклейкою у вигляді листка.",
      description: "Bottle with a metal lid and a leaf-shaped sticker.",
      category: "bottles",
      place_en: "Sports hall changing room",
      place_uk: "Роздягальня спортивної зали",
      place: "Sports hall changing room",
      foundDate: "2026-12-02",
      foundShift: "2nd shift",
      foundShift_uk: "2 зміна",
      foundPeriod: "After school",
      foundPeriod_uk: "Після уроків",
      status: "available",
      photo: "assets/images/bottle.jpg",
      icon: "🧴"
    },
    {
      id: "finding-3",
      title_en: "Blue pencil case",
      title_uk: "Синій пенал",
      title: "Blue pencil case",
      description_en: "Pencil case with two compartments. It contains a pen, a ruler, and three colored pencils.",
      description_uk: "Пенал із двома відділеннями. Всередині ручка, лінійка та три кольорові олівці.",
      description: "Pencil case with two compartments. It contains a pen, a ruler, and three colored pencils.",
      category: "stationery",
      place_en: "Room 112",
      place_uk: "Кабінет 112",
      place: "Room 112",
      foundDate: "2026-12-04",
      foundShift: "1st shift",
      foundShift_uk: "1 зміна",
      foundPeriod: "During break",
      foundPeriod_uk: "На перерві",
      status: "available",
      photo: "assets/images/stationery.jpg",
      icon: "✏️"
    },
    {
      id: "finding-4",
      title_en: "Black jacket",
      title_uk: "Чорна куртка",
      title: "Black jacket",
      description_en: "Light jacket with two side pockets. There is a small light-colored label on the inner lining.",
      description_uk: "Легка куртка із двома бічними кишенями. На внутрішній підкладці маленька світла бирка.",
      description: "Light jacket with two side pockets. There is a small light-colored label on the inner lining.",
      category: "clothing",
      place_en: "First-floor changing room",
      place_uk: "Роздягальня першого поверху",
      place: "First-floor changing room",
      foundDate: "2026-11-25",
      foundShift: "1st shift",
      foundShift_uk: "1 зміна",
      foundPeriod: "Between 1st and 2nd period",
      foundPeriod_uk: "Між першим і другим уроком",
      status: "returned",
      photo: "assets/images/jacket.jpg",
      icon: "🧥"
    }
  ];

  function read(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function ensureSeedData() {
    const findings = read(FINDINGS_KEY, null);
    const claims = read(CLAIMS_KEY, null);
    const lostReports = read(LOST_REPORTS_KEY, null);

    if (!Array.isArray(findings)) {
      write(FINDINGS_KEY, seedFindings);
    } else {
      const migratedFindings = findings.map(function (finding) {
        const seedFinding = seedFindings.find(function (seed) {
          return seed.id === finding.id;
        });

        if (!finding.photo && seedFinding) {
          finding.photo = seedFinding.photo;
        }
        if (!finding.icon && seedFinding) {
          finding.icon = seedFinding.icon;
        }
        if (!finding.foundShift && seedFinding) {
          finding.foundShift = seedFinding.foundShift;
        }
        if (!finding.foundPeriod && seedFinding) {
          finding.foundPeriod = seedFinding.foundPeriod;
        }
        if (seedFinding) {
          finding.title_en = seedFinding.title_en;
          finding.title_uk = seedFinding.title_uk;
          finding.description_en = seedFinding.description_en;
          finding.description_uk = seedFinding.description_uk;
          finding.place_en = seedFinding.place_en;
          finding.place_uk = seedFinding.place_uk;
          finding.foundShift_uk = seedFinding.foundShift_uk;
          finding.foundPeriod_uk = seedFinding.foundPeriod_uk;
        }
        return finding;
      });

      write(FINDINGS_KEY, migratedFindings);
    }
    if (!Array.isArray(claims)) {
      write(CLAIMS_KEY, []);
    }
    if (!Array.isArray(lostReports)) {
      write(LOST_REPORTS_KEY, []);
    }
  }

  window.FindBackStorage = {
    getFindings: function () {
      ensureSeedData();
      const findings = read(FINDINGS_KEY, seedFindings);
      return Array.isArray(findings) ? findings : seedFindings;
    },
    saveFindings: function (findings) {
      return write(FINDINGS_KEY, findings);
    },
    getClaims: function () {
      ensureSeedData();
      const claims = read(CLAIMS_KEY, []);
      return Array.isArray(claims) ? claims : [];
    },
    saveClaims: function (claims) {
      return write(CLAIMS_KEY, claims);
    },
    getLostReports: function () {
      ensureSeedData();
      const reports = read(LOST_REPORTS_KEY, []);
      return Array.isArray(reports) ? reports : [];
    },
    saveLostReports: function (reports) {
      return write(LOST_REPORTS_KEY, reports);
    },
    resetDemo: function () {
      return write(FINDINGS_KEY, seedFindings) && write(CLAIMS_KEY, []) && write(LOST_REPORTS_KEY, []);
    }
  };

  ensureSeedData();
})();
