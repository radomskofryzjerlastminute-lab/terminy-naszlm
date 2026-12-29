/* Kategorie, gotowe terminy i ikony (własne rysunki). */
window.TER = (function () {
  "use strict";
  var P = { /* 24×24, currentColor */
    auto: '<path class="f" d="M5.6 6.200 3.500 11.400A2.500 2.500 0 0 0 2 13.700V18h2.200v1.700h3V18h9.600v1.700h3V18H22v-4.300a2.500 2.500 0 0 0-1.500-2.300l-2.100-5.200A2 2 0 0 0 16.500 5h-9a2 2 0 0 0-1.900 1.200Z"/><path class="b" d="M7.500 7h9l1.500 4H6ZM5 13.200h3v1.800H5ZM16 13.200h3v1.800h-3Z"/>',
    dom: '<path class="f" d="M12 2.800 1.800 11.500l1.500 1.700L5 11.800V21h14v-9.200l1.700 1.400 1.500-1.700Z"/><path class="b" d="M9.800 14h4.400v7H9.800Z"/>',
    dok: '<rect class="f" x="2" y="4.500" width="20" height="15" rx="2.500"/><circle class="b" cx="8" cy="10.300" r="2.200"/><path class="b" d="M4.500 16.500c.3-2 1.700-3 3.500-3s3.200 1 3.500 3ZM14 8.500h5.500V10H14ZM14 12h5.500v1.500H14ZM14 15.500h3.500V17H14Z"/>',
    zdr: '<path class="f" d="M12 21S2.500 15.200 2.500 8.800C2.500 5.700 4.800 3.500 7.500 3.500c1.900 0 3.500 1 4.500 2.600 1-1.600 2.600-2.600 4.500-2.600 2.700 0 5 2.200 5 5.300C21.500 15.200 12 21 12 21Z"/><path class="b" d="M11 8h2v2.500h2.500v2H13V15h-2v-2.500H8.500v-2H11Z"/>',
    zwi: '<ellipse class="f" cx="6" cy="10" rx="2.200" ry="2.900"/><ellipse class="f" cx="18" cy="10" rx="2.200" ry="2.900"/><ellipse class="f" cx="9.500" cy="5.800" rx="2.100" ry="2.900"/><ellipse class="f" cx="14.500" cy="5.800" rx="2.100" ry="2.900"/><path class="f" d="M12 11.300c3 0 6 3.500 6 6.200 0 2-1.500 3-3 3-1.200 0-2-.6-3-.6s-1.800.6-3 .6c-1.500 0-3-1-3-3 0-2.700 3-6.200 6-6.200Z"/>',
    gwa: '<path class="f" d="M12 2 4 5v6.500c0 5 3.400 8.700 8 10.500 4.600-1.800 8-5.500 8-10.500V5Z"/><path class="b" d="m10.800 15.700-3.500-3.500 1.500-1.500 2 2 4.500-4.700 1.500 1.500Z"/>',
    pla: '<path class="f" d="M4 2.500 6 4l2-1.500L10 4l2-1.500L14 4l2-1.500L18 4l2-1.500v19L18 20l-2 1.500L14 20l-2 1.500L10 20l-2 1.500L6 20l-2 1.500Z"/><path class="b" d="M7 8h10v1.600H7ZM7 11.700h10v1.600H7ZM7 15.400h6V17H7Z"/>',
    uro: '<path class="f" d="M8.500 13.200 5 3l2-.8 5 9 5-9 2 .8-3.500 10.200a4 4 0 1 1-2.300.5L12 15l-1.200-1.300a4 4 0 1 1-2.300-.5Z"/><circle class="b" cx="8" cy="17.200" r="1.900"/><circle class="b" cx="16" cy="17.200" r="1.900"/>',
    inne: '<path class="f" d="M12 2a6.500 6.500 0 0 0-6.500 6.500v4.700L3.500 16.500V18h17v-1.500l-2-3.300V8.500A6.500 6.500 0 0 0 12 2ZM9.300 19.300a2.800 2.800 0 0 0 5.400 0Z"/>',
    foto: '<path class="l" d="M4 8h3.500L9 5.500h6L16.500 8H20a1 1 0 0 1 1 1v9.500a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle class="l" cx="12" cy="13.500" r="3.500"/>',
    mik: '<rect class="l" x="9" y="3" width="6" height="11" rx="3"/><path class="l" d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
    wys: '<path class="f" d="M3 20.500 21.500 12 3 3.500l2.500 7L14 12l-8.500 1.500Z"/>',
    lista: '<path class="l" d="M4 6h.01M4 12h.01M4 18h.01M9 6h11M9 12h11M9 18h11"/>',
    mies: '<rect class="l" x="3.500" y="5" width="17" height="15.500" rx="2"/><path class="l" d="M3.500 10h17M8 2.800V7M16 2.800V7"/>',
    wiec: '<circle class="f" cx="5" cy="12" r="2"/><circle class="f" cx="12" cy="12" r="2"/><circle class="f" cx="19" cy="12" r="2"/>',
    plus: '<path class="l g" d="M12 5v14M5 12h14"/>', ok: '<path class="l g" d="m5 12.500 4.500 4.500L19 7.500"/>', dzw: '<path class="l" d="M6 16V9.500a6 6 0 0 1 12 0V16l1.500 2h-15ZM10 20.500h4"/>'
  };
  var KAT = { auto: "Auto", dom: "Dom", dok: "Dokumenty", zdr: "Zdrowie", zwi: "Zwierzę", gwa: "Gwarancja", pla: "Płatności", uro: "Uroda", inne: "Inne" };
  /* id, nazwa, kategoria, powtarzanie, dni przypomnień, wzór do rozpoznania, liczyć następny od: d = dnia zrobienia, t = terminu */
  var G = [
    ["przeglad", "Przegląd auta", "auto", "12m", [14, 3], /przeglad\w* (auta|samochod|techniczn|rejestr)|badani\w* techniczn|przeglad\w* motocykl/, "d"], ["oc", "Ubezpieczenie OC", "auto", "12m", [30, 7], /\boc\b|\bac\b|ubezpieczeni\w* (auta|samochod)|polis\w* (oc|ac|auta|samochod)/, "t"],
    ["olej", "Wymiana oleju", "auto", "12m", [14], /olej|rozrzad|filtr\w* (kabin|paliw)/, "d"], ["opony", "Wymiana opon", "auto", "6m", [14], /\bopon/, "d"],
    ["dowod", "Dowód osobisty", "dok", "", [60, 14], /dowod/, "t"], ["paszport", "Paszport", "dok", "", [90, 30], /paszport/, "t"], ["prawko", "Prawo jazdy", "dok", "", [60, 14], /praw\w* jazdy/, "t"],
    ["komin", "Kominiarz", "dom", "12m", [14, 3], /komin/, "d"], ["gaz", "Przegląd gazu i pieca", "dom", "12m", [14, 3], /\bgaz|\bpiec|kociol|kotl/, "d"], ["czad", "Bateria w czujniku czadu", "dom", "12m", [3], /czad|czujnik/, "d"], ["polisad", "Ubezpieczenie domu", "dom", "12m", [30, 7], /(ubezpieczeni\w*|polis\w*) (domu|mieszkan)/, "t"], ["filtr", "Filtr do wody", "dom", "6m", [3], /filtr/, "d"],
    ["gwar", "Gwarancja", "gwa", "", [30, 7], /gwaranc|rekojmi|paragon/, "t"],
    ["dent", "Dentysta", "zdr", "6m", [7, 1], /dentyst|stomatolog|\bzab(a|ek|ka|kow)?\b|\bzeb(a|ow|em)\b|ortodon|higienizac/, "d"], ["badania", "Badania krwi", "zdr", "12m", [7, 1], /badani|morfolog|\bkrew|\bkrwi/, "d"], ["oczy", "Okulista", "zdr", "24m", [7, 1], /okulist|\bwzrok|badani\w* oczu/, "d"], ["lekarz", "Wizyta u lekarza", "zdr", "", [7, 1], /lekarz|doktor|wizyt\w* u|kardiolog|ortoped|dermatolog|ginekolog|rehabilit|przychodn|szpital|recept|\blek[iow]*\b|szczepi/, "d"],
    ["pies", "Szczepienie psa lub kota", "zwi", "12m", [14, 3], /(szczepi\w*|wscieklizn\w*).*(ps[aiy]|kot|zwierz)|(ps[aiy]|kot\w*) .*szczepi|wscieklizn/, "d"], ["robaki", "Odrobaczanie", "zwi", "3m", [3], /odrobacz|kleszcz|pchl/, "d"], ["wet", "Weterynarz", "zwi", "", [7, 1], /weteryn|\bps[aiy]\b|\bkot[aoy]?\b/, "d"],
    ["umowa", "Koniec umowy", "pla", "", [45, 14], /umow|abonament|internet|telefon komork|siec kom/, "t"], ["podatek", "Podatek lub PIT", "pla", "", [14, 3], /podat|\bpit\b|skarbow/, "t"], ["rata", "Rachunek lub rata", "pla", "1m", [3], /\brat[ayeę]\b|rachun|czynsz/, "t"], ["zapl", "Inna płatność", "pla", "", [3], /oplat|zaplac|przelew|faktur|mandat/, "t"],
    ["fryz", "Fryzjer", "uro", "", [1], /fryzj|barber|paznok|hybryd|kosmet|\bbrwi|\brzes|masaz/, "d"]
  ].map(function (x) { return { id: x[0], n: x[1], kat: x[2], co: x[3], przyp: x[4], wz: x[5], od: x[6] }; });
  function iko(n, k) { return '<svg class="iko ' + (k || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || P.inne) + "</svg>"; }
  function rozp(q) { return G.filter(function (g) { return g.wz.test(q); })[0] || null; }
  function gotowy(id) { return G.filter(function (g) { return g.id === id; })[0] || null; }
  /* dokąd dalej: tylko nasze aplikacje */
  function link(t) {
    var S = "https://naszlastminute.pl/", q = DATY.bez(t.n), g = rozp(q), id = g ? g.id : "";
    if (id === "dent") return [S + "#stomatolog", "Wolne terminy u dentysty"]; if (id === "fryz" || t.kat === "uro") return [S + (/masaz/.test(q) ? "#masaz" : /paznok|hybryd|kosmet|brwi|rzes/.test(q) ? "#uroda" : "#fryzjer"), "Wolne terminy w salonach"];
    return null;
  }
  return { KAT: KAT, G: G, iko: iko, rozp: rozp, gotowy: gotowy, link: link };
})();
