(function () {
  "use strict";

  const FINDINGS_KEY = "findback.findings.v1";
  const CLAIMS_KEY = "findback.claims.v1";

  const seedFindings = [
    {
      id: "finding-1",
      title: "Сірі навушники",
      description: "Бездротові навушники в синьому чохлі. На корпусі є невеликий слід подряпини.",
      category: "Електроніка",
      place: "Коридор біля кабінету 204",
      foundDate: "2026-11-28",
      foundShift: "1 зміна",
      foundPeriod: "Між третім і четвертим уроком",
      status: "Доступна",
      photo: "assets/images/headphones.jpg",
      icon: "🎧"
    },
    {
      id: "finding-2",
      title: "Зелена пляшка",
      description: "Пляшка з металевою кришкою та наклейкою у вигляді листка.",
      category: "Пляшки",
      place: "Роздягальня спортивної зали",
      foundDate: "2026-12-02",
      foundShift: "2 зміна",
      foundPeriod: "Після уроків",
      status: "Доступна",
      photo: "assets/images/bottle.jpg",
      icon: "🧴"
    },
    {
      id: "finding-3",
      title: "Синій пенал",
      description: "Пенал із двома відділеннями. Всередині ручка, лінійка та три кольорові олівці.",
      category: "Канцелярія",
      place: "Кабінет 112",
      foundDate: "2026-12-04",
      foundShift: "1 зміна",
      foundPeriod: "На перерві",
      status: "Доступна",
      photo: "assets/images/stationery.jpg",
      icon: "✏️"
    },
    {
      id: "finding-4",
      title: "Чорна куртка",
      description: "Легка куртка із двома бічними кишенями. На внутрішній підкладці маленька світла бирка.",
      category: "Одяг",
      place: "Роздягальня першого поверху",
      foundDate: "2026-11-25",
      foundShift: "1 зміна",
      foundPeriod: "Між першим і другим уроком",
      status: "Повернена",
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
        return finding;
      });

      write(FINDINGS_KEY, migratedFindings);
    }
    if (!Array.isArray(claims)) {
      write(CLAIMS_KEY, []);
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
    resetDemo: function () {
      return write(FINDINGS_KEY, seedFindings) && write(CLAIMS_KEY, []);
    }
  };

  ensureSeedData();
})();
