/* Pamiętnik terminów: rozumienie dat po polsku. Bez internetu, ten sam kod dla Minutka i dla zdjęć. */
(function (W) {
  "use strict";
  var MIES = [["styczen", "stycznia", "sty"], ["luty", "lutego", "lut"], ["marzec", "marca", "mar"], ["kwiecien", "kwietnia", "kwi"], ["maj", "maja", "maj"], ["czerwiec", "czerwca", "cze"], ["lipiec", "lipca", "lip"], ["sierpien", "sierpnia", "sie"], ["wrzesien", "wrzesnia", "wrz"], ["pazdziernik", "pazdziernika", "paz"], ["listopad", "listopada", "lis"], ["grudzien", "grudnia", "gru"]];
  var MR = "stycz(?:en|nia|niu)|lut(?:y|ego|ym)|mar(?:zec|ca|cu)|kwie(?:cien|tnia|tniu)|maj(?:a|u)?|czerw(?:iec|ca|cu)|lip(?:iec|ca|cu)|sierp(?:ien|nia|niu)|wrze(?:sien|snia|sniu)|pazdziernik(?:a|u)?|listopad(?:a|zie)?|grud(?:zien|nia|niu)";
  var DN = [/niedziel/, /poniedzial/, /wtor/, /srod/, /czwart/, /piat/, /sobot/];
  var LICZ = { jeden: 1, jedna: 1, dwa: 2, dwie: 2, trzy: 3, cztery: 4, piec: 5, szesc: 6, siedem: 7, osiem: 8, dziewiec: 9, dziesiec: 10, jedenascie: 11, dwanascie: 12, czternascie: 14, pietnascie: 15, dwadziescia: 20, trzydziesci: 30, kilka: 3, pare: 3 };
  var PORZ = ["pierwszego", "drugiego", "trzeciego", "czwartego", "piatego", "szostego", "siodmego", "osmego", "dziewiatego", "dziesiatego", "jedenastego", "dwunastego", "trzynastego", "czternastego", "pietnastego", "szesnastego", "siedemnastego", "osiemnastego", "dziewietnastego", "dwudziestego", "", "", "", "", "", "", "", "", "", "trzydziestego"];
  var GODZ = { pierwszej: 13, drugiej: 14, trzeciej: 15, czwartej: 16, piatej: 17, szostej: 18, siodmej: 7, osmej: 8, dziewiatej: 9, dziesiatej: 10, jedenastej: 11, dwunastej: 12, trzynastej: 13, czternastej: 14, pietnastej: 15, szesnastej: 16, siedemnastej: 17, osiemnastej: 18 };
  /* ta sama długość co oryginał, żeby dało się wyciąć datę z nazwy */
  function bez(s) { return String(s == null ? "" : s).normalize("NFC").toLowerCase().split("").map(function (c) { return c === "ł" ? "l" : c.normalize("NFD")[0]; }).join(""); }
  function dwa(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + dwa(d.getMonth() + 1) + "-" + dwa(d.getDate()); }
  function zIso(s) { var p = String(s).split("-"); return new Date(+p[0], p[1] - 1, +p[2], 12); }
  function dzis() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); }
  function plusDni(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12); }
  /* 31 stycznia + miesiąc = 28 lutego */
  function plusMies(d, n) { var r = new Date(d.getFullYear(), d.getMonth() + n, 1, 12), o = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate(); r.setDate(Math.min(d.getDate(), o)); return r; }
  function plus(d, co) { var m = /^(\d+)([mtd])$/.exec(co || ""); return !m ? null : m[2] === "m" ? plusMies(d, +m[1]) : plusDni(d, +m[1] * (m[2] === "t" ? 7 : 1)); }
  function dobra(r, m, d) { var x = new Date(r, m - 1, d, 12); return m >= 1 && m <= 12 && d >= 1 && x.getMonth() === m - 1 && x.getDate() === d ? x : null; }
  function ostDz(r, m) { return new Date(r, m, 0, 12); }
  function ktoryM(s) { for (var i = 0; i < 12; i++) if (s.slice(0, 3) === MIES[i][0].slice(0, 3)) return i + 1; return 0; }
  function lata(r) { r = +r; return r < 100 ? 2000 + r : r; }
  /* bez roku: najbliższa taka data */
  function najbl(m, d, od) { var x = dobra(od.getFullYear(), m, d); if (x && x >= od) return x; for (var i = 1; i < 9; i++) if ((x = dobra(od.getFullYear() + i, m, d))) return x; return null; }
  function co(q) { /* powtarzanie */
    var m; if ((m = /\b(co ?rok|co ?roku|corocznie|rokrocznie|raz (?:w|na) roku?|kazdego roku)\b/.exec(q))) return { co: "12m", m: m };
    if ((m = /\bco (?:pol roku|polrocze)\b|\b(?:dwa|2) razy w roku\b/.exec(q))) return { co: "6m", m: m }; if ((m = /\b(co kwartal|kwartalnie)\b/.exec(q))) return { co: "3m", m: m };
    if ((m = /\b(co miesiac|co miesiaca|miesiecznie|raz w miesiacu|kazdego miesiaca)\b/.exec(q))) return { co: "1m", m: m }; if ((m = /\b(co tydzien|cotygodniowo|raz w tygodniu)\b/.exec(q))) return { co: "1t", m: m };
    if ((m = /\bco (?:drugi|dwa|2) (?:tydzien|tygodnie)\b/.exec(q))) return { co: "2t", m: m }; if ((m = /\bco (?:drugi) rok\b/.exec(q))) return { co: "24m", m: m };
    if ((m = /\bco (\d+|[a-z]+) (dni|tygodni\w*|miesi\w+|lat\w*)\b/.exec(q))) { var n = +m[1] || LICZ[m[1]]; if (n > 0) return { co: /^lat/.test(m[2]) ? n * 12 + "m" : /^mies/.test(m[2]) ? n + "m" : /^tyg/.test(m[2]) ? n + "t" : n + "d", m: m }; } return null;
  }
  function data(q, od) {
    var m, x, n, i;
    if ((m = /\b(20\d\d)[-.\/](\d\d?)[-.\/](\d\d?)\b/.exec(q)) && (x = dobra(+m[1], +m[2], +m[3]))) return { d: x, m: m };
    if ((m = /\b(\d\d?)\s?[-.\/]\s?(\d\d?)\s?[-.\/]\s?(20\d\d|\d\d)(?:\s?r\b\.?)?(?!\d)/.exec(q)) && (x = dobra(lata(m[3]), +m[2], +m[1]))) return { d: x, m: m };
    var D = "(\\d\\d?|" + ["trzydziestego pierwszego"].concat(PORZ.slice(0, 9).map(function (p) { return "dwudziestego " + p; }), PORZ.filter(Boolean)).join("|") + ")";
    if ((m = new RegExp("\\b" + D + "(?:[-. ]?(?:go|ego))?\\.? ?(" + MR + ")\\b(?:\\s+(20\\d\\d)(?:\\s?r(?:oku|\\.)?\\b\\.?)?)?").exec(q))) {
      n = +m[1]; if (!n) { var p = m[1].split(" "); n = PORZ.indexOf(p[0]) + 1 + (p[1] ? PORZ.indexOf(p[1]) + 1 : 0); } i = ktoryM(m[2]); x = m[3] ? dobra(+m[3], i, n) : najbl(i, n, od);
      if (x && !m[3]) { var pr = /^\s*(?:w )?(przyszlym|przyszlego|za) rok/.exec(q.slice(m.index + m[0].length)); if (pr && x.getFullYear() === od.getFullYear()) x = dobra(x.getFullYear() + 1, i, n) || x; } if (x) return { d: x, m: m };
    }
    if ((m = new RegExp("\\b(?:do (?:konca )?|w |z koncem |koniec )?(" + MR + ")\\s+(20\\d\\d)(?:\\s?r(?:oku|\\.)?\\b\\.?)?").exec(q))) return { d: ostDz(+m[2], ktoryM(m[1])), m: m, mies: 1 };
    if ((m = /(^|[^\d.\-\/])(0?[1-9]|1[0-2])\s?[\/.]\s?(20\d\d)\b/.exec(q))) return { d: ostDz(+m[3], +m[2]), m: m, mies: 1 };
    if ((m = /\b(\d\d?)[.\/](0?[1-9]|1[0-2])\b(?![.\/\d]|\s?(?:zl|km|kg))/.exec(q)) && (x = najbl(+m[2], +m[1], od))) return { d: x, m: m };
    if ((m = new RegExp("\\b(?:do konca |w |koniec |z koncem )(" + MR + ")\\b").exec(q))) { i = ktoryM(m[1]); x = ostDz(od.getFullYear(), i); if (x < od) x = ostDz(od.getFullYear() + 1, i); return { d: x, m: m, mies: 1 }; }
    if ((m = /\bpojutrze\b/.exec(q))) return { d: plusDni(od, 2), m: m }; if ((m = /\bjutro\b/.exec(q))) return { d: plusDni(od, 1), m: m }; if ((m = /\b(dzis|dzisiaj)\b/.exec(q))) return { d: od, m: m }; if ((m = /\bwczoraj\b/.exec(q))) return { d: plusDni(od, -1), m: m };
    if ((m = /\bza (?:pol roku)\b/.exec(q))) return { d: plusMies(od, 6), m: m }; if ((m = /\bza (?:poltora roku)\b/.exec(q))) return { d: plusMies(od, 18), m: m };
    if ((m = /\bza (?:(\d+|[a-z]+) )?(dzien|dni|tydzien|tygodni\w*|miesi\w+|rok|lat\w*)\b/.exec(q))) { n = m[1] ? +m[1] || LICZ[m[1]] : 1; if (n) return { d: /^dn|^dzien/.test(m[2]) ? plusDni(od, n) : /^tyg|^tydz/.test(m[2]) ? plusDni(od, 7 * n) : /^mies/.test(m[2]) ? plusMies(od, n) : plusMies(od, 12 * n), m: m }; }
    if ((m = /\bdo konca (miesiaca|roku|tygodnia)\b|\bna koniec (miesiaca|roku|tygodnia)\b/.exec(q))) { n = m[1] || m[2]; return { d: n === "roku" ? new Date(od.getFullYear(), 11, 31, 12) : n === "tygodnia" ? plusDni(od, (7 - od.getDay()) % 7) : ostDz(od.getFullYear(), od.getMonth() + 1), m: m }; }
    if ((m = /\b(?:w |we |na |do )?(?:(przyszl\w+|nastepn\w+|najblizsz\w+) )?(niedziel[eaęi]|poniedzial(?:ek|ku)|wtor(?:ek|ku)|srod[eay]|czwart(?:ek|ku)|piat(?:ek|ku)|sobot[eay])(?: (za tydzien))?/.exec(q))) { for (i = 0; i < 7 && !DN[i].test(m[2]); i++); n = (i - od.getDay() + 7) % 7 || 7; if (m[3]) n += 7; else if (/^(przysz|nast)/.test(m[1] || "")) { var pon = (8 - od.getDay()) % 7 || 7; n = pon + (i + 6) % 7; } return { d: plusDni(od, n), m: m }; }
    if ((m = new RegExp("\\b" + D + "-?(?:go|ego)?\\b(?= (?:o |na |mam)|$)").exec(q)) && (/go/.test(m[0]) || !/\d/.test(m[1]))) { n = +m[1] || PORZ.indexOf(m[1]) + 1; if (n) for (i = 0; i < 3; i++) { x = dobra(od.getFullYear() + Math.floor((od.getMonth() + i) / 12), (od.getMonth() + i) % 12 + 1, n); if (x && x >= od) return { d: x, m: m }; } }
    return null;
  }
  function godz(q) {
    var m = /\b(?:o |na |godz\w*\.? ?|o godz\w*\.? )(\d\d?)(?:[:.](\d\d))?\b(?! ?(?:zl|km|dni|tyg|mies|lat|%))/.exec(q) || /\b(\d\d?):(\d\d)\b/.exec(q), n; if (m && +m[1] < 24 && +(m[2] || 0) < 60) { n = +m[1]; if (/^ ?(po poludniu|wieczorem)/.test(q.slice(m.index + m[0].length)) && n < 12) n += 12; return { g: dwa(n) + ":" + (m[2] || "00"), m: m }; }
    if ((m = new RegExp("\\bo (" + Object.keys(GODZ).join("|") + ")(?: (trzydziesci))?\\b").exec(q))) return { g: dwa(GODZ[m[1]]) + ":" + (m[2] ? "30" : "00"), m: m }; return null;
  }
  function wytnij(t, q, m) { var p = " ".repeat(m[0].length); return [t.slice(0, m.index) + p + t.slice(m.index + m[0].length), q.slice(0, m.index) + p + q.slice(m.index + m[0].length)]; }
  /* „dentysta w piątek o 15 co pół roku” → { d, g, co, n: „dentysta” } */
  function zdanie(tekst, od) {
    od = od || dzis(); var t = String(tekst).normalize("NFC").replace(/\s+/g, " ").trim(), q = bez(t), r = { d: null, g: "", co: "" }, x, w;
    if ((x = co(q))) { r.co = x.co; w = wytnij(t, q, x.m); t = w[0]; q = w[1]; } if ((x = data(q, od))) { r.d = iso(x.d); r.mies = !!x.mies; w = wytnij(t, q, x.m); t = w[0]; q = w[1]; } if ((x = godz(q))) { r.g = x.g; w = wytnij(t, q, x.m); t = w[0]; q = w[1]; }
    r.n = t.replace(/\s+/g, " ").trim(); return r;
  }
  /* wszystkie daty z tekstu odczytanego ze zdjęcia, najpierw przyszłe i te przy słowach „ważne do” */
  function wszystkie(tekst, od) {
    od = od || dzis(); var W2 = {}, L = String(tekst).split(/\n+/);
    L.forEach(function (l, nr) {
      var t = l.replace(/(\d)\s*([.\-\/])\s*(?=\d)/g, "$1$2").replace(/\b[oO](?=\d)/g, "0").replace(/(\d)[oO](?=\d|\b)/g, "$10").replace(/(\d)[lI|](?=[.\d])/g, "$11"), q = bez(t), x, ile = 0; var kont = bez(L[nr - 1] || "") + " " + q;
      while (ile++ < 6 && (x = data(q, od))) {
        var s = x.m[0], pelna = /20\d\d/.test(s) || /\d\d?[-.\/]\d\d?[-.\/]\d\d/.test(s); if (pelna && /\d/.test(s)) { var r = x.d.getFullYear(), k = iso(x.d); if (r > od.getFullYear() - 30 && r < od.getFullYear() + 25) { var p = 0; if (/wazn|waznosc|termin|nastepn|kolejn|do dnia|\bdo\b|expir|koniec|obowiazuj/.test(kont)) p += 4; if (/urodz|wystaw|zawar|wydan|sprzedaz/.test(q)) p -= 4; if (x.d >= od) p += 6; if (x.mies) p -= 1; if (!W2[k] || W2[k].p < p) W2[k] = { d: k, p: p, linia: l.replace(/\s+/g, " ").trim().slice(0, 60) }; } }
        q = q.slice(0, x.m.index) + " ".repeat(s.length) + q.slice(x.m.index + s.length);
      }
    });
    return Object.keys(W2).map(function (k) { return W2[k]; }).sort(function (a, b) { return b.p - a.p || (a.d < b.d ? 1 : -1); });
  }
  W.DATY = { zdanie: zdanie, wszystkie: wszystkie, iso: iso, zIso: zIso, dzis: dzis, plus: plus, plusDni: plusDni, plusMies: plusMies, bez: bez, MIES: MIES };
})(typeof window === "undefined" ? globalThis : window);
