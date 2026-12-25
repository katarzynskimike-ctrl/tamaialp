(function() {
  "use strict";
  var X = [
    { id: "g1", nazwa: "Implanty — wyszukiwarka", krotka: "Implanty (G)", plat: "google", typ: "Sieć wyszukiwania", tematy: ["Implanty — cena", "Implanty — etapy leczenia", "Konsultacja implantologiczna", "Brak zęba — co dalej"] },
    { id: "g2", nazwa: "Nazwa kliniki", krotka: "Nazwa kliniki", plat: "google", typ: "Sieć wyszukiwania · nazwa kliniki", marka: !0, tematy: ["Konsultacja", "Przegląd", "Higienizacja", "Ból zęba"] },
    { id: "g3", nazwa: "Ortodoncja dla dorosłych", krotka: "Ortodoncja", plat: "google", typ: "Performance Max", tematy: ["Nakładki — cena", "Aparat stały u dorosłych", "Konsultacja ortodontyczna"] },
    { id: "m1", nazwa: "Implanty — film", krotka: "Implanty (film)", plat: "meta", typ: "Facebook i Instagram", tematy: ["Implanty — cena", "Implanty na raty", "Konsultacja implantologiczna"] },
    { id: "m2", nazwa: "Wybielanie — Instagram", krotka: "Wybielanie", plat: "meta", typ: "Instagram", tematy: ["Wybielanie — cena", "Wybielanie — ile trwa"] }
  ], la = ["Przesunięcie wizyty", "Pytanie o fakturę", "Pomyłka numeru", "Pytanie o dojazd"], fa = ["Konsultacja", "Przegląd", "Ból zęba", "Higienizacja", "Implanty — cena", "Leczenie kanałowe"], J = [{ id: "ak", imie: "Anna K." }, { id: "kw", imie: "Karolina W." }, { id: "ps", imie: "Piotr S." }, { id: "ml", imie: "Marta L." }], na = {
    "2026-09": {
      g1: { ak: [5, 1], kw: [3, 1], ps: [2, 2], ml: [1, 1] },
      g2: { ak: [2, 0], kw: [2, 1], ps: [1, 0], ml: [1, 1] },
      g3: { ak: [1, 1], kw: [1, 1], ps: [0, 1], ml: [0, 0] },
      m1: { ak: [1, 1], kw: [1, 0], ps: [1, 1], ml: [0, 2] },
      m2: { ak: [1, 0], kw: [0, 1], ps: [0, 1], ml: [0, 0] },
      bez: { ak: [25, 5], kw: [19, 7], ps: [10, 8], ml: [7, 7] }
    },
    "2026-08": {
      g1: { ak: [3, 1], kw: [2, 1], ps: [1, 1], ml: [1, 1] },
      g2: { ak: [2, 0], kw: [1, 0], ps: [1, 0], ml: [1, 1] },
      g3: { ak: [0, 1], kw: [0, 1], ps: [1, 0], ml: [0, 1] },
      m1: { ak: [1, 0], kw: [1, 1], ps: [0, 1], ml: [0, 1] },
      m2: { ak: [0, 0], kw: [0, 0], ps: [0, 1], ml: [0, 0] },
      bez: { ak: [24, 5], kw: [18, 6], ps: [9, 7], ml: [7, 8] }
    }
  }, L = {
    "2026-09": {
      nazwa: "wrzesień",
      nazwaD: "wrześniu",
      wD: "we wrześniu",
      k: {
        g1: { wyd: 2480, klik: 812, T: 24, A: 19, C: 3, B: 2, U: 11, O: 5, I: 6, cU: 2, cO: 1, cI: 0, nowi: 9 },
        g2: { wyd: 640, klik: 655, T: 15, A: 13, C: 1, B: 1, U: 6, O: 2, I: 6, cU: 0, cO: 0, cI: 1, nowi: 3 },
        g3: { wyd: 1650, klik: 1020, T: 9, A: 7, C: 0, B: 2, U: 2, O: 3, I: 2, cU: 0, cO: 0, cI: 0, nowi: 2 },
        m1: { wyd: 1420, klik: 960, T: 11, A: 8, C: 2, B: 1, U: 3, O: 4, I: 3, cU: 1, cO: 1, cI: 0, nowi: 2 },
        m2: { wyd: 1120, klik: 1380, T: 6, A: 4, C: 0, B: 2, U: 1, O: 2, I: 1, cU: 0, cO: 0, cI: 0, nowi: 1 }
      },
      bez: { T: 182, A: 150, C: 14, B: 18, U: 61, O: 27, I: 76, cU: 6, cO: 4, cI: 4, nowi: 22 }
    },
    "2026-08": {
      nazwa: "sierpień",
      nazwaD: "sierpniu",
      wD: "w sierpniu",
      k: {
        g1: { wyd: 2300, klik: 760, T: 18, A: 14, C: 2, B: 2, U: 7, O: 4, I: 5, cU: 1, cO: 1, cI: 0, nowi: 6 },
        g2: { wyd: 600, klik: 610, T: 13, A: 12, C: 0, B: 1, U: 5, O: 1, I: 6, cU: 0, cO: 0, cI: 0, nowi: 2 },
        g3: { wyd: 1700, klik: 1100, T: 8, A: 5, C: 1, B: 2, U: 1, O: 3, I: 2, cU: 0, cO: 1, cI: 0, nowi: 1 },
        m1: { wyd: 1300, klik: 880, T: 9, A: 6, C: 1, B: 2, U: 2, O: 3, I: 2, cU: 1, cO: 0, cI: 0, nowi: 2 },
        m2: { wyd: 1e3, klik: 1200, T: 4, A: 3, C: 0, B: 1, U: 0, O: 1, I: 2, cU: 0, cO: 0, cI: 0, nowi: 0 }
      },
      bez: { T: 175, A: 141, C: 15, B: 19, U: 58, O: 26, I: 72, cU: 6, cO: 5, cI: 4, nowi: 20 }
    }
  }, ea = {
    google: [{ m: "kwi", wyd: 4300, U: 9, T: 32 }, { m: "maj", wyd: 4400, U: 10, T: 33 }, { m: "cze", wyd: 4500, U: 10, T: 35 }, { m: "lip", wyd: 4600, U: 13, T: 40 }],
    meta: [{ m: "kwi", wyd: 1900, U: 3, T: 12 }, { m: "maj", wyd: 2e3, U: 4, T: 14 }, { m: "cze", wyd: 2e3, U: 3, T: 14 }, { m: "lip", wyd: 2200, U: 4, T: 15 }]
  }, ca = { "2026-09": { pokaz: 2140, accept: 690, ustaw: 25, reject: 205 }, "2026-08": { pokaz: 1980, accept: 610, ustaw: 20, reject: 190 } }, H = ["2026-08", "2026-09"], ba = { "2026-08": "sie", "2026-09": "wrz" }, u = { m: "2026-09", p: "wszystkie", stan: "pelny", bez: !1, sort: "kU", dir: 1, zakres: "reklamy" };
  function E(t, a, n, e) {
    if (t = Math.abs(t), t === 1) return a;
    var i = t % 10, o = t % 100;
    return i >= 2 && i <= 4 && !(o >= 12 && o <= 14) ? n : e;
  }
  function D(t) {
    return String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g, "\xA0");
  }
  function Wa(t) {
    return t.toFixed(2).replace(".", ",");
  }
  function U(t) {
    return D(t) + "\xA0zł";
  }
  function T(t) {
    return String(t).replace(/[&<>"']/g, function(a) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[a];
    });
  }
  function ha(t, a) {
    return Math.abs(t - a) > 2 * Math.sqrt(t + a);
  }
  function K(t, a) {
    return a ? Math.round(100 * t / a) + "%" : "—";
  }
  function ga(t, a) {
    if (!a) return null;
    var n = 1.96, e = t / a, i = 1 + n * n / a, o = (e + n * n / (2 * a)) / i, l = n * Math.sqrt(e * (1 - e) / a + n * n / (4 * a * a)) / i;
    return [Math.max(0, o - l), Math.min(1, o + l)];
  }
  function ja(t, a, n, e) {
    if (!a || !e) return !1;
    var i = (t + n) / (a + e), o = Math.sqrt(i * (1 - i) * (1 / a + 1 / e));
    return o > 0 && Math.abs(t / a - n / e) > 2 * o;
  }
  function M(t, a) {
    return (a || document).querySelector(t);
  }
  function G(t, a) {
    return Array.prototype.slice.call((a || document).querySelectorAll(t));
  }
  function P(t) {
    var a = L[t];
    return X.filter(function(n) {
      return u.p === "wszystkie" || n.plat === u.p;
    }).map(function(n) {
      var e = a.k[n.id], i = {};
      for (var o in n) i[o] = n[o];
      for (var l in e) i[l] = e[l];
      return i.R = e.A + e.C, i.oferta = e.U + e.O, i.skut = i.oferta ? e.U / i.oferta : null, i.kosztZnany = !(u.stan === "niepelny" && n.plat === "meta" && t === "2026-09"), i.kT = i.kosztZnany && e.T ? e.wyd / e.T : null, i.kU = i.kosztZnany && e.U ? e.wyd / e.U : null, i;
    });
  }
  function Y(t) {
    var a = { strata: 0, wyd: 0, wydZn: 0, T: 0, TZn: 0, UZn: 0, A: 0, C: 0, B: 0, U: 0, O: 0, I: 0, cU: 0, cO: 0, cI: 0, nowi: 0, nowiZn: 0, klik: { google: 0, meta: 0 } };
    return t.forEach(function(n) {
      ["wyd", "T", "A", "C", "B", "U", "O", "I", "cU", "cO", "cI", "nowi"].forEach(function(e) {
        a[e] += n[e];
      }), a.klik[n.plat] += n.klik, n.kosztZnany && (a.wydZn += n.wyd, a.TZn += n.T, a.UZn += n.U, a.nowiZn += n.nowi, a.strata += n.T ? n.B * n.wyd / n.T : 0);
    }), a.R = a.A + a.C, a.oferta = a.U + a.O, a.skut = a.oferta ? a.U / a.oferta : null, a.kT = a.TZn ? a.wydZn / a.TZn : null, a.kU = a.UZn ? a.wydZn / a.UZn : null, a.kR = a.wydZn && a.R ? a.wydZn / (a.TZn ? a.R * a.TZn / a.T : a.R) : null, a.kO = a.oferta && a.TZn ? a.wydZn / (a.oferta * a.TZn / a.T) : null, a.kNowy = a.nowiZn ? a.wydZn / a.nowiZn : null, a.czesciowo = a.wydZn < a.wyd, a;
  }
  function ia(t, a) {
    return t.kosztZnany ? t.marka ? { t: "Utrzymaj", c: "", w: "Kampania na nazwę kliniki: dzwonią osoby, które już szukają kliniki z nazwy. Budżet rośnie tu tylko do liczby takich wyszukiwań, więc niski koszt nie znaczy, że warto dokładać." } : t.U >= 5 && a.kU && t.kU <= 0.8 * a.kU ? { t: "Dołóż budżetu", c: "dobrze", w: "Umawia taniej niż średnia kampanii i ma dość rozmów, żeby to nie był przypadek. Warto sprawdzić, czy kampania nie wyczerpuje dziennego budżetu przed wieczorem." } : t.T >= 5 && a.kT && t.kT >= 1.4 * a.kT ? { t: "Do optymalizacji", c: "opt", w: "Telefon z tej kampanii kosztuje wyraźnie więcej niż średnia. Warto zapytać agencję o grupę odbiorców i o to, co reklama obiecuje — rozmowy pokazują, o co pytają dzwoniący." } : t.U < 5 ? { t: "Obserwuj", c: "", w: "Za mało umówień w tym miesiącu, żeby ocenić koszt wizyty. Koszt telefonu jest w normie — wróć do niej za miesiąc." } : { t: "Utrzymaj", c: "", w: "Koszty w okolicy średniej kampanii." } : { t: "Brak danych", c: "" };
  }
  function q() {
    G("#miesiace button").forEach(function(r) {
      r.setAttribute("aria-pressed", String(r.dataset.m === u.m));
    }), G("#platformy button").forEach(function(r) {
      r.setAttribute("aria-pressed", String(r.dataset.p === u.p));
    }), G("#stany button").forEach(function(r) {
      r.setAttribute("aria-pressed", String(r.dataset.stan === u.stan));
    });
    var t = L[u.m];
    ["google", "meta"].forEach(function(r) {
      var m = X.filter(function(w) {
        return w.plat === r;
      }).reduce(function(w, h) {
        return w + t.k[h.id].T;
      }, 0);
      M("#lp-" + r).textContent = m + " tel.";
    });
    var a = M("#baner"), n = M("#tresc");
    if (a.hidden = !0, a.innerHTML = "", u.stan === "ladowanie") {
      n.innerHTML = '<div class="szkielet" aria-busy="true" aria-label="Wczytywanie raportu"><div style="height:184px"></div><div style="height:320px"></div><div style="height:420px"></div></div>';
      return;
    }
    if (u.stan === "pusty") {
      var s = t.bez, e = X.reduce(function(m, w) {
        return m + t.k[w.id].T;
      }, 0) + s.T;
      n.innerHTML = '<section class="karta pusty"><span class="lbl">Brak podłączonej reklamy</span><h2>Podłącz konto Google Ads albo Meta, a pokażemy, ile kosztuje telefon i umówiona wizyta</h2><p>Telefony liczymy już teraz: ' + t.wD + ' było ich <strong class="num">' + D(e) + '</strong>. Po podłączeniu konta przypiszemy je do kampanii i dodamy wydatki — wstecz do 30 dni.</p><div class="btny"><button class="btn" type="button" data-akcja="podlacz">Podłącz konto reklamowe</button><button class="btn drugi" type="button" data-akcja="jak">Jak to działa</button></div><div class="komunikat" id="kom-pusty" role="status"></div></section>';
      return;
    }
    u.stan === "niepelny" && u.m === "2026-09" && u.p !== "google" && (a.hidden = !1, a.innerHTML = '<div class="ban" role="status"><div><b>Meta nie przesłała kosztów od 24 września.</b> Koszt telefonu i wizyty z kampanii Mety pokażemy po uzupełnieniu danych. Telefony, rozmowy i umówienia są pełne — liczymy je z centrali, nie z Mety.</div></div>');
    var i = P(u.m), o = Y(i), l = H[H.indexOf(u.m) - 1], c = l ? Y(P(l)) : null, s = L[u.m].bez;
    n.innerHTML = Ua(i, o, c) + Ta(i, o) + Ma(i, o) + Aa(i, o) + Ia() + '<div class="dwie">' + Ba(i, o) + Za(i, o) + "</div>" + Ka() + Ca(i, o, s), xa(o), sa(i), ma(i, o), ka(i);
  }
  function Q(t, a, n, e, i, o, l) {
    if (a == null || t == null) return "";
    var c = ha(n, e), s = i ? t < a : t > a, r = c ? s ? "lepiej" : "gorzej" : "", m = l + ": " + o(a) + " · " + (c ? s ? "lepiej" : "gorzej" : "w granicach wahań");
    return '<span class="delta ' + r + '">' + m + "</span>";
  }
  function da(t, a, n, e, i) {
    if (!a || !e) return "";
    var o = ja(t, a, n, e), l = t / a > n / e;
    return '<span class="delta ' + (o ? l ? "lepiej" : "gorzej" : "") + '">' + i + ": " + K(n, e) + " · " + (o ? l ? "lepiej" : "gorzej" : "w granicach wahań") + "</span>";
  }
  function Ua(t, a, n) {
    var e = L[u.m], i = u.p === "google" ? " z Google Ads" : u.p === "meta" ? " z Mety" : "", o = e.wD.charAt(0).toUpperCase() + e.wD.slice(1) + " reklamy" + i + ' przyniosły <strong class="num">' + a.T + "\xA0" + E(a.T, "telefon", "telefony", "telefonów") + '</strong> i <strong class="num">' + a.U + "\xA0" + E(a.U, "umówioną wizytę", "umówione wizyty", "umówionych wizyt") + "</strong>.", l = t.filter(function(h) {
      return h.kU && h.U >= 3 && !h.marka;
    }).sort(function(h, b) {
      return h.kU - b.kU;
    }), c = a.kT ? a.strata : null, s = (a.kT ? "Telefon z reklamy kosztował średnio " + U(a.kT) + ", umówiona wizyta " + U(a.kU) + (a.czesciowo ? " (tylko Google Ads — Meta niepełna)" : "") + ". " : "") + (a.oferta ? "Z " + a.oferta + " " + E(a.oferta, "rozmowy", "rozmów", "rozmów") + " o ofercie " + a.U + " " + E(a.U, "skończyła się", "skończyły się", "skończyło się") + " wizytą — skuteczność ofertowa " + K(a.U, a.oferta) + ". " : "") + (l.length ? "Najtaniej umawia „" + T(l[0].nazwa) + "” — " + U(l[0].kU) + " za wizytę. " : "") + (a.B ? a.B + "\xA0" + E(a.B, "telefon", "telefony", "telefonów") + " z reklam " + E(a.B, "został", "zostały", "zostało") + " bez kontaktu" + (c ? " — to ok. " + U(Math.round(c / 10) * 10) + " wydatku" + (a.czesciowo ? " (bez Mety)." : ".") : ".") : ""), r = n ? L[H[H.indexOf(u.m) - 1]].nazwa : "";
    function m(h, b, k, z, g) {
      return '<div class="kafel' + (g ? " glowny" : "") + '"><span class="lbl">' + h + '</span><span class="w num">' + b + '</span><span class="sub">' + k + "</span>" + z + "</div>";
    }
    var w = '<span class="brak">brak danych</span>';
    return '<section class="odp" aria-label="Podsumowanie miesiąca"><div class="odp-tekst"><span class="lbl">Najważniejsze ' + e.wD + "</span><p>" + o + "</p><p>" + s + '</p></div><div class="kafle">' + m("Wydatek na reklamy", U(a.wyd), a.czesciowo ? "w tym Meta niepełna" : "Google Ads" + (u.p === "wszystkie" ? " + Meta" : ""), n ? Q(a.wyd, n.wyd, a.T, n.T, !1, U, r).replace(/ · (lepiej|gorzej|w granicach wahań)/, "") : "") + m("Telefony z reklam", D(a.T), "odebrane lub oddzwonione: " + a.R, n ? Q(a.T, n.T, a.T, n.T, !1, D, r) : "") + m("Skuteczność ofertowa", K(a.U, a.oferta), a.U + " z " + a.oferta + " rozmów o ofercie", n ? da(a.U, a.oferta, n.U, n.oferta, r) : "") + m("Koszt telefonu", a.kT ? U(a.kT) : w, "wydatek ÷ telefony z reklam", n ? Q(a.kT, n.kT, a.T, n.T, !0, U, r) : "") + m("Koszt umówionej wizyty", a.kU ? U(a.kU) : w, "wydatek ÷ umówione z reklam", n ? Q(a.kU, n.kU, a.U, n.U, !0, U, r) : "", !0) + m("Nowi pacjenci", D(a.nowi), "z " + a.U + " umówionych" + (a.kNowy ? " · " + U(a.kNowy) + " za nowego" : ""), n ? Q(a.nowi, n.nowi, a.nowi, n.nowi, !1, D, r) : "") + "</div></section>";
  }
  function Ta(t, a) {
    var n = a.T ? "Z " + a.T + " " + E(a.T, "telefonu", "telefonów", "telefonów") + " z reklam " + a.U + " " + E(a.U, "skończył się", "skończyły się", "skończyło się") + " umówioną wizytą" : "Brak telefonów z reklam", e = [
      { n: "Telefony", v: a.T, c: "var(--c-tel)", kos: a.kT, kl: "za telefon", sub: "wszystkie z kampanii" },
      { n: "Odebrane", v: a.R, c: "var(--c-odb)", kos: a.kT && a.R ? a.wydZn / (a.R * a.TZn / a.T) : null, kl: "za rozmowę", sub: "w tym " + a.C + " po oddzwonieniu" },
      { n: "W sprawie oferty", v: a.oferta, c: "var(--c-oferta)", kos: a.kO, kl: "za rozmowę o ofercie", sub: "pytali o wizytę lub cenę" },
      { n: "Umówione", v: a.U, c: "var(--c-umow)", kos: a.kU, kl: "za umówioną wizytę", sub: "skuteczność ofertowa " + K(a.U, a.oferta), cel: !0 }
    ], i = ["", a.B + " bez kontaktu", a.I + " w innej sprawie", a.O + " bez terminu"], o = Math.max(1, a.T), l = "", c = "", s = '<span class="brak">brak danych</span>';
    e.forEach(function(k, z) {
      var g = 2 * z + 1, v = z ? e[z - 1].v ? Math.round(100 * k.v / e[z - 1].v) : 0 : null;
      z > 0 && (l += '<div class="lsvg" style="grid-column:' + (g - 1) + '" aria-hidden="true"><svg data-l="' + z + '" preserveAspectRatio="none"></svg></div><div class="proc num" style="grid-column:' + (g - 1) + '">' + v + "%</div>", c += '<div class="krok num">↓ ' + v + "% · " + i[z] + "</div>");
      var I = k.kos ? U(k.kos) : s;
      l += '<div class="gora" style="grid-column:' + g + '"><span class="lbl">' + k.n + '</span><span class="w num">' + D(k.v) + '</span><span class="sub">' + k.sub + '</span></div><div class="slup" style="grid-column:' + g + '"><div class="bar" style="background:' + k.c + ";--h:" + (k.v / o).toFixed(3) + '"></div></div><div class="koszt' + (k.cel ? " cel" : "") + '" style="grid-column:' + g + '"><span class="w num">' + I + '</span><span class="sub">' + k.kl + "</span></div>", c += '<div class="wiersz"><div style="display:grid"><span class="lbl">' + k.n + '</span><span class="w num">' + D(k.v) + '</span></div><div class="koszt"><span class="w num">' + I + '</span><span class="sub">' + k.kl + '</span></div><div class="pas"><b style="background:' + k.c + ";width:" + (100 * k.v / o).toFixed(1) + '%"></b></div></div>';
    });
    var r = "";
    u.p !== "meta" && (r += '<div class="rz"><span>Google Ads</span><b class="num">' + D(a.klik.google) + "</b></div>"), u.p !== "google" && (r += '<div class="rz"><span>Meta</span><b class="num">' + D(a.klik.meta) + "</b></div>");
    var m = [];
    if (u.p !== "meta") {
      var w = t.filter(function(k) {
        return k.plat === "google";
      }).reduce(function(k, z) {
        return k + z.T;
      }, 0);
      w && m.push("Google: 1 telefon na " + Math.round(a.klik.google / w) + " kliknięć");
    }
    if (u.p !== "google") {
      var h = t.filter(function(k) {
        return k.plat === "meta";
      }).reduce(function(k, z) {
        return k + z.T;
      }, 0);
      h && m.push("Meta: 1 telefon na " + Math.round(a.klik.meta / h) + " kliknięć");
    }
    var b = a.kT ? Math.round(a.strata / 10) * 10 : null;
    return '<section class="karta" aria-labelledby="t-lejek"><div class="karta-head"><div><span class="lbl">Lejek</span><h2 id="t-lejek">' + n + '</h2></div></div><div class="lejek"><div class="wejscie"><div style="display:grid"><span class="lbl">Reklama</span><span class="w num">' + U(a.wyd) + '</span><span class="sub">wydatek w miesiącu</span></div><div style="display:grid;gap:4px"><span class="lbl">Kliknięcia</span>' + r + '<span class="sub">' + m.join("<br>") + "</span></div>" + (u.p === "wszystkie" ? '<span class="sub">Kliknięć z dwóch platform nie sumujemy — ta sama osoba bywa liczona przez obie.</span>' : "") + '</div><div class="lejek-d">' + l + '</div><div class="lejek-m">' + c + '</div></div><div class="ubytki"><div class="ubytek strata"><span class="lbl">Bez kontaktu</span><span class="w num">' + a.B + " " + E(a.B, "telefon", "telefony", "telefonów") + (b ? " · ok. " + U(b) : "") + '</span><span class="sub">Nieodebrane i nieoddzwonione. Kwota to koszt telefonu kampanii, z której dzwonili' + (a.czesciowo ? " (bez Mety)" : "") + '.</span></div><div class="ubytek"><span class="lbl">Inna sprawa</span><span class="w num">' + a.I + " " + E(a.I, "rozmowa", "rozmowy", "rozmów") + '</span><span class="sub">Przesunięcie wizyty, faktura, pomyłka — dzwonili z reklamy, ale nie o nową wizytę.</span></div><div class="ubytek oferta"><span class="lbl">Oferta bez terminu</span><span class="w num">' + a.O + " " + E(a.O, "pacjent", "pacjentów", "pacjentów") + '</span><span class="sub">Pytali o wizytę lub cenę, ale się nie umówili. To lista do oddzwonienia.</span></div></div></section>';
  }
  function xa(t) {
    var a = [t.T, t.R, t.oferta, t.U], n = Math.max(1, t.T), e = 168;
    G(".lsvg svg").forEach(function(i) {
      var o = +i.dataset.l, l = a[o - 1] / n * e, c = a[o] / n * e, s = 56, r = (e - l) / 2, m = (e - c) / 2;
      i.setAttribute("viewBox", "0 0 " + s + " " + e), i.innerHTML = '<path d="M0 ' + r + " C" + s / 2 + " " + r + " " + s / 2 + " " + m + " " + s + " " + m + " L" + s + " " + (m + c) + " C" + s / 2 + " " + (m + c) + " " + s / 2 + " " + (r + l) + " 0 " + (r + l) + ' Z" fill="var(--fg)" fill-opacity=".08"/>';
    });
  }
  function Ma(t, a) {
    var n = t.slice().sort(function(o, l) {
      return l.U - o.U;
    })[0], e = n && a.U ? "Najwięcej umówionych daje „" + T(n.nazwa) + "”: " + n.U + " z " + a.U : "Skąd dzwonią pacjenci", i = L[u.m].bez;
    return '<section class="karta" aria-labelledby="t-sankey"><div class="karta-head"><div><span class="lbl">Skąd dzwonią i czym to się kończy</span><h2 id="t-sankey">' + e + '</h2></div><label class="przelacznik"><input type="checkbox" id="pokaz-bez"' + (u.bez ? " checked" : "") + "> Pokaż też telefony bez śladu reklamy (" + i.T + ')</label></div><div class="przewin" id="sankey-d"><div class="sankey-box" id="sankey"></div></div><div class="sankey-m" id="sankey-m"></div><div class="legenda"><span><i style="background:var(--c-umow)"></i>umówiona wizyta</span><span><i style="background:var(--c-oferta)"></i>rozmowa o ofercie bez terminu</span><span><i style="background:var(--c-tel)"></i>inna sprawa</span><span><i style="background:var(--c-strata)"></i>bez kontaktu</span><span>Najedź na kampanię, żeby zobaczyć tylko jej drogę. Kliknij, żeby otworzyć rozmowy.</span></div></section>';
  }
  function Oa(t) {
    var a = M("#sankey-m");
    if (a) {
      var n = L[u.m].bez, e = t.slice().sort(function(i, o) {
        return o.U - i.U || o.T - i.T;
      });
      u.bez && e.push(Object.assign({ id: "bez", nazwa: "Bez śladu reklamy", bez: !0 }, n)), a.innerHTML = e.map(function(i) {
        var o = [[i.U, "var(--c-umow)"], [i.O, "var(--c-oferta)"], [i.I, "var(--c-tel)"], [i.B, "var(--c-strata)"]].filter(function(c) {
          return c[0] > 0;
        }), l = '<span class="rz"><span class="naz">' + T(i.nazwa) + '</span><span class="sub num">' + i.T + " tel. → <b>" + i.U + " " + E(i.U, "umówiona", "umówione", "umówionych") + '</b></span></span><span class="stos" role="img" aria-label="Umówione ' + i.U + ", oferta bez terminu " + i.O + ", inna sprawa " + i.I + ", bez kontaktu " + i.B + '">' + o.map(function(c) {
          return '<i style="flex:' + c[0] + " 1 0;background:" + c[1] + '"></i>';
        }).join("") + "</span>";
        return i.bez ? '<div style="display:grid;gap:8px;opacity:.75">' + l + "</div>" : '<button type="button" data-k="' + i.id + '" aria-label="' + T(i.nazwa) + ': otwórz rozmowy">' + l + "</button>";
      }).join("");
    }
  }
  function sa(t) {
    Oa(t);
    var a = M("#sankey");
    if (!a) return;
    var n = Math.max(640, a.clientWidth), e = Math.max(280, Math.min(480, t.length * 64 + (u.bez ? 160 : 40))), i = L[u.m].bez, o = t.slice().sort(function(d, p) {
      return p.U - d.U || p.T - d.T;
    }).map(function(d) {
      return { id: d.id, et: d.nazwa, k: d };
    });
    u.bez && o.push({ id: "bez", et: "Bez śladu reklamy", k: Object.assign({ id: "bez", nazwa: "Bez śladu reklamy" }, i), bez: !0 });
    var l = [{ id: "odb", et: "Odebrane od razu", kol: "var(--c-odb)" }, { id: "odd", et: "Oddzwoniliśmy", kol: "var(--c-odb)" }, { id: "bk", et: "Bez kontaktu", kol: "var(--c-strata)" }], c = [{ id: "U", et: "Umówiona wizyta", kol: "var(--c-umow)" }, { id: "O", et: "Oferta bez terminu", kol: "var(--c-oferta)" }, { id: "I", et: "Inna sprawa", kol: "var(--c-tel)" }], s = [];
    o.forEach(function(d, p) {
      var f = d.k;
      s.push({ s: d.id, t: "odb", v: f.A, ci: p, kol: "var(--c-odb)" }, { s: d.id, t: "odd", v: f.C, ci: p, kol: "var(--c-odb)" }, { s: d.id, t: "bk", v: f.B, ci: p, kol: "var(--c-strata)" }), s.push({ s: "odb", t: "U", v: f.U - f.cU, ci: p, z: d.id, kol: "var(--c-umow)" }, { s: "odb", t: "O", v: f.O - f.cO, ci: p, z: d.id, kol: "var(--c-oferta)" }, { s: "odb", t: "I", v: f.I - f.cI, ci: p, z: d.id, kol: "var(--c-tel)" }), s.push({ s: "odd", t: "U", v: f.cU, ci: p, z: d.id, kol: "var(--c-umow)" }, { s: "odd", t: "O", v: f.cO, ci: p, z: d.id, kol: "var(--c-oferta)" }, { s: "odd", t: "I", v: f.cI, ci: p, z: d.id, kol: "var(--c-tel)" });
    }), s = s.filter(function(d) {
      return d.v > 0;
    }), s.forEach(function(d) {
      d.z || (d.z = d.s);
    });
    var r = [o, l, c], m = {}, w = 12, h = 10, b = 8, k = 8, z = [230, Math.round(n * 0.56), n - 190], g = r.map(function(d, p) {
      return d.map(function(f) {
        var C = s.filter(function(O) {
          return p === 0 ? O.s === f.id : O.t === f.id;
        }).reduce(function(O, A) {
          return O + A.v;
        }, 0);
        return p === 1 && f.id !== "bk" && (C = Math.max(C, s.filter(function(O) {
          return O.s === f.id;
        }).reduce(function(O, A) {
          return O + A.v;
        }, 0))), C;
      });
    }), v = Math.min.apply(null, r.map(function(d, p) {
      var f = g[p].reduce(function(C, O) {
        return C + O;
      }, 0);
      return (e - b - k - h * (d.length - 1)) / Math.max(1, f);
    }));
    r.forEach(function(d, p) {
      var f = b;
      d.forEach(function(A, R) {
        var N = Math.max(2, g[p][R] * v);
        m[A.id] = { x: z[p], y: f, h: N, v: g[p][R], n: A, ki: p, ni: R, oy: 0, iy: 0 }, f += N + h;
      });
      var C = f - h - b, O = (e - b - k - C) / 2;
      d.forEach(function(A) {
        m[A.id].y += O;
      });
    });
    var I = { odb: 0, odd: 1, bk: 2, U: 0, O: 1, I: 2 }, W = s.slice().sort(function(d, p) {
      return I[d.t] - I[p.t] || d.ci - p.ci;
    });
    W.forEach(function(d) {
      var p = m[d.s];
      d.sy = p.y + p.oy, p.oy += d.v * v;
    });
    var _ = s.slice().sort(function(d, p) {
      var f = m[d.s], C = m[p.s];
      return f.ki - C.ki || f.ni - C.ni || d.ci - p.ci;
    });
    _.forEach(function(d) {
      var p = m[d.t];
      d.ty = p.y + p.iy, p.iy += d.v * v;
    });
    for (var B = o.map(function(d) {
      var p = m[d.id];
      return { id: d.id, c: p.y + p.h / 2, y: p.y + p.h / 2 };
    }), y = 1; y < B.length; y++) B[y].y = Math.max(B[y].y, B[y - 1].y + 36);
    if (B.length && B[B.length - 1].y > e - 20) {
      B[B.length - 1].y = e - 20;
      for (var j = B.length - 2; j >= 0; j--) B[j].y = Math.min(B[j].y, B[j + 1].y - 36);
    }
    B.forEach(function(d) {
      m[d.id].ly = d.y;
    });
    var x = '<svg viewBox="0 0 ' + n + " " + e + '" height="' + e + '" role="img" aria-label="Przepływ telefonów od kampanii przez rozmowę do wyniku">';
    s.forEach(function(d, p) {
      var f = m[d.s], C = m[d.t], O = d.v * v, A = f.x + w, R = C.x, N = (A + R) / 2;
      x += '<path class="wst" data-z="' + d.z + '" data-i="' + p + '" d="M' + A + " " + d.sy + "C" + N + " " + d.sy + " " + N + " " + d.ty + " " + R + " " + d.ty + "L" + R + " " + (d.ty + O) + "C" + N + " " + (d.ty + O) + " " + N + " " + (d.sy + O) + " " + A + " " + (d.sy + O) + 'Z" fill="' + d.kol + '" fill-opacity="' + (d.z === "bez" ? 0.18 : 0.38) + '"/>';
    }), Object.keys(m).forEach(function(d) {
      var p = m[d], f = p.ki, C = f === 0 ? p.n.bez ? "var(--c-tel)" : "var(--fg)" : p.n.kol, O = f === 0 && !p.n.bez;
      x += '<g class="' + (O ? "wezel" : "") + '" data-z="' + d + '"' + (O ? ' tabindex="0" role="button" aria-label="' + T(p.n.et) + ": " + p.v + ' telefonów. Otwórz rozmowy."' : "") + ">", x += '<rect x="' + p.x + '" y="' + p.y + '" width="' + w + '" height="' + p.h + '" rx="3" fill="' + C + '"/>';
      var A = p.y + p.h / 2;
      if (f === 0) {
        var R = p.ly;
        Math.abs(R - A) > 4 && (x += '<path d="M' + (p.x - 8) + " " + (R + 4) + "L" + (p.x - 2) + " " + A + '" stroke="var(--faint)" fill="none"/>'), x += '<text class="halo" x="' + (p.x - 12) + '" y="' + (R - 1) + '" text-anchor="end" font-size="14" font-weight="700">' + T(p.n.et) + '</text><text class="t-sub" x="' + (p.x - 12) + '" y="' + (R + 15) + '" text-anchor="end" font-size="12">' + p.v + " " + E(p.v, "telefon", "telefony", "telefonów") + (p.n.k.U != null ? " · " + p.n.k.U + " umów." : "") + "</text>";
      } else f === 1 ? x += '<text class="halo" x="' + (p.x + w + 8) + '" y="' + (A + 4) + '" font-size="12" font-weight="700">' + T(p.n.et) + " " + p.v + "</text>" : x += '<text x="' + (p.x + w + 10) + '" y="' + (A - 1) + '" font-size="14" font-weight="700">' + T(p.n.et) + '</text><text class="t-sub" x="' + (p.x + w + 10) + '" y="' + (A + 15) + '" font-size="12">' + p.v + " " + E(p.v, "rozmowa", "rozmowy", "rozmów") + "</text>";
      x += "</g>";
    }), x += '</svg><div class="dymek" id="dymek" hidden></div>', a.innerHTML = x;
    var Z = M("#dymek", a);
    function F(d) {
      G(".wst", a).forEach(function(p) {
        p.style.opacity = !d || p.dataset.z === d ? "1" : "0.12";
      });
    }
    G(".wezel", a).forEach(function(d) {
      var p = d.dataset.z, f = m[p].n.k;
      function C(A) {
        F(p), Z.hidden = !1, Z.innerHTML = "<b>" + T(f.nazwa) + "</b><br>" + f.T + " tel. → " + (f.A + f.C) + " rozmów → " + (f.U + f.O) + " o ofercie → <b>" + f.U + " umówione</b>" + (f.kU ? "<br>" + U(f.kU) + " za wizytę" : "");
        var R = a.getBoundingClientRect(), N = d.getBoundingClientRect();
        Z.style.left = Math.min(R.width - 250, Math.max(0, N.right - R.left + 8)) + "px", Z.style.top = Math.max(0, N.top - R.top - 4) + "px";
      }
      function O() {
        F(null), Z.hidden = !0;
      }
      d.addEventListener("mouseenter", C), d.addEventListener("focus", C), d.addEventListener("mouseleave", O), d.addEventListener("blur", O), d.addEventListener("click", function() {
        $(p);
      }), d.addEventListener("keydown", function(A) {
        (A.key === "Enter" || A.key === " ") && (A.preventDefault(), $(p));
      });
    });
  }
  function Aa(t, a) {
    var n = t.filter(function(z) {
      return z.kU;
    }), e = n.length ? Math.min.apply(null, n.map(function(z) {
      return z.kU;
    })) : 0, i = n.length ? Math.max.apply(null, n.map(function(z) {
      return z.kU;
    })) : 0, o = n.length > 1 ? "Umówiona wizyta kosztuje od " + U(e) + " do " + U(i) + " — zależnie od kampanii" : "Kampanie w tym miesiącu", l = [["nazwa", "Kampania"], ["wyd", "Wydatek"], ["T", "Telefony"], ["lejek", "Telefon → wizyta"], ["U", "Umówione"], ["skut", "Skuteczność ofertowa"], ["kT", "Koszt telefonu"], ["kU", "Koszt wizyty"], ["oc", "Ocena"]], c = Math.max.apply(null, t.map(function(z) {
      return z.T;
    }).concat([1])), s = Math.max.apply(null, n.map(function(z) {
      return z.kU;
    }).concat([1])), r = t.slice().sort(function(z, g) {
      var v = z[u.sort], I = g[u.sort];
      return u.sort === "nazwa" ? u.dir * String(v).localeCompare(String(I), "pl") : v == null ? 1 : I == null ? -1 : u.dir * (v - I);
    }), m = l.map(function(z) {
      var g = z[0] !== "lejek" && z[0] !== "oc", v = u.sort === z[0] ? u.dir > 0 ? "ascending" : "descending" : "none";
      return '<th scope="col"' + (g ? ' aria-sort="' + v + '"' : "") + ">" + (g ? '<button type="button" data-sort="' + z[0] + '">' + z[1] + (u.sort === z[0] ? u.dir > 0 ? " ↑" : " ↓" : "") + "</button>" : z[1]) + "</th>";
    }).join(""), w = '<span class="brak">brak danych</span>', h = r.map(function(z) {
      var g = ia(z, a);
      return '<tr tabindex="0" data-k="' + z.id + '" aria-label="Otwórz rozmowy kampanii ' + T(z.nazwa) + '"><td><span class="nazwa">' + T(z.nazwa) + '</span><span class="plat ' + z.plat + '"><i></i>' + (z.plat === "google" ? "Google Ads" : "Meta") + " · " + T(z.typ) + '</span></td><td class="num">' + U(z.wyd) + '</td><td class="num"><span class="w">' + z.T + "</span></td><td>" + aa(z, c) + '</td><td class="num"><span class="w">' + z.U + '</span><div class="sub">' + z.nowi + " " + E(z.nowi, "nowy", "nowych", "nowych") + '</div></td><td class="num"><span class="w">' + K(z.U, z.oferta) + '</span><div class="sub">' + z.U + " z " + z.oferta + '</div></td><td class="num">' + (z.kT ? U(z.kT) : w) + '</td><td class="num">' + (z.kU ? '<span class="w">' + U(z.kU) + '</span><span class="tor" aria-hidden="true"><s style="left:' + 100 * a.kU / s + '%"></s><b style="left:' + 100 * z.kU / s + '%"></b></span>' : z.kosztZnany ? '<span class="brak">bez umówień</span>' : w) + '</td><td><span class="ocena ' + g.c + '">' + g.t + "</span></td></tr>";
    }).join(""), b = L[u.m].bez, k = '<tr class="bez"><td>Bez śladu reklamy<div class="sub">numer główny, polecenia, wizytówka Google</div></td><td>—</td><td class="num">' + b.T + "</td><td>" + aa(Object.assign({}, b, { R: b.A + b.C, oferta: b.U + b.O })) + '</td><td class="num">' + b.U + '</td><td class="num">' + K(b.U, b.U + b.O) + '<div class="sub">' + b.U + " z " + (b.U + b.O) + "</div></td><td>—</td><td>—</td><td></td></tr>";
    return '<section class="karta" aria-labelledby="t-tab"><div class="karta-head"><div><span class="lbl">Kampanie</span><h2 id="t-tab">' + o + '</h2></div><span class="sub">Kreska na torze pod kosztem wizyty = średnia wszystkich kampanii (' + (a.kU ? U(a.kU) : "brak danych") + '). Kliknij wiersz, żeby zobaczyć rozmowy.</span></div><div class="przewin" id="tabela-d"><table><thead><tr>' + m + "</tr></thead><tbody>" + h + '</tbody><tfoot><tr><td>Razem kampanie</td><td class="num">' + U(a.wyd) + '</td><td class="num">' + a.T + "</td><td>" + aa(a, c) + '</td><td class="num">' + a.U + '</td><td class="num">' + K(a.U, a.oferta) + '<div class="sub">' + a.U + " z " + a.oferta + '</div></td><td class="num">' + (a.kT ? U(a.kT) : w) + '</td><td class="num">' + (a.kU ? U(a.kU) : w) + "</td><td></td></tr>" + k + "</tfoot></table></div>" + Ea(r, a, b) + "</section>";
  }
  function Ea(t, a, n) {
    var e = '<span class="brak">brak</span>';
    function i(l) {
      return '<span class="liczby"><span><span class="lbl">Telefony</span><span class="w num">' + l.T + '</span></span><span><span class="lbl">Umówione</span><span class="w num">' + l.U + '</span></span><span><span class="lbl">Skuteczność</span><span class="w num">' + K(l.U, l.U + l.O) + '</span></span><span><span class="lbl">Koszt tel.</span><span class="w num">' + (l.kT ? U(l.kT) : l.bez ? "—" : e) + '</span></span><span><span class="lbl">Koszt wizyty</span><span class="w num">' + (l.kU ? U(l.kU) : l.bez ? "—" : e) + "</span></span></span>";
    }
    var o = t.map(function(l) {
      var c = ia(l, a);
      return '<button type="button" class="kk" data-k="' + l.id + '" aria-label="' + T(l.nazwa) + ': otwórz rozmowy"><span class="gora"><span><span class="naz">' + T(l.nazwa) + '</span><span class="plat ' + l.plat + '"><i></i>' + (l.plat === "google" ? "Google Ads" : "Meta") + " · " + T(l.typ) + '</span></span><span class="ocena ' + c.c + '">' + c.t + "</span></span>" + i(l) + aa(l) + "</button>";
    }).join("");
    return o += '<div class="kk suma"><span class="naz">Razem kampanie · ' + U(a.wyd) + "</span>" + i(a) + "</div>", o += '<div class="kk bez"><span class="naz">Bez śladu reklamy</span><span class="sub">numer główny, polecenia, wizytówka Google</span>' + i(Object.assign({ bez: !0 }, n)) + "</div>", '<div class="kamp-m">' + o + "</div>";
  }
  function aa(t) {
    var a = Math.max(1, t.T), n = 120, e = [t.T, t.R != null ? t.R : t.A + t.C, t.oferta != null ? t.oferta : t.U + t.O, t.U], i = ["var(--c-tel)", "var(--c-odb)", "var(--c-oferta)", "var(--c-umow)"], o = "";
    return e.forEach(function(l, c) {
      o += '<rect x="0" y="' + c * 7 + '" width="' + Math.max(l ? 2 : 0, n * l / a).toFixed(1) + '" height="5" rx="2" fill="' + i[c] + '"/>';
    }), '<svg width="' + n + '" height="26" viewBox="0 0 ' + n + ' 26" role="img" aria-label="Telefony ' + e[0] + ", rozmowy " + e[1] + ", o ofercie " + e[2] + ", umówione " + e[3] + '" style="display:block;margin-left:auto">' + o + "</svg>";
  }
  function ua(t) {
    return X.map(function(a) {
      return Object.assign({}, a, L[t].k[a.id]);
    }).concat([Object.assign({ id: "bez", nazwa: "Bez śladu reklamy", tematy: fa }, L[t].bez)]);
  }
  function pa(t) {
    return u.zakres === "wszystkie" ? ua(t) : P(t);
  }
  function V(t) {
    var a = na[t], n = pa(t).map(function(c) {
      return c.id;
    }), e = J.map(function(c) {
      var s = 0, r = 0;
      return n.forEach(function(m) {
        var w = (a[m] || {})[c.id];
        w && (s += w[0], r += w[1]);
      }), { id: c.id, imie: c.imie, U: s, O: r, n: s + r };
    }), i = e.reduce(function(c, s) {
      return c + s.U;
    }, 0), o = e.reduce(function(c, s) {
      return c + s.n;
    }, 0), l = o ? i / o : 0;
    return e.forEach(function(c) {
      c.zak = ga(c.U, c.n), c.stan = c.n ? c.zak[0] > l ? "wyzej" : c.zak[1] < l ? "rozwoj" : "norma" : "brak";
    }), e.sort(function(c, s) {
      return c.imie.localeCompare(s.imie, "pl");
    }), { lista: e, U: i, n: o, sr: l };
  }
  var ya = { wyzej: ["Powyżej średniej", "dobrze"], rozwoj: ["Do rozwoju: propozycja terminu", "opt"], norma: ["W granicach średniej", ""], brak: ["Brak rozmów o ofercie", ""] };
  function Ia() {
    var t = V(u.m), a = L[u.m], n = (function() {
      var r = u.zakres;
      u.zakres = "wszystkie";
      var m = V(u.m);
      return u.zakres = r, m;
    })(), e = (function() {
      var r = u.zakres;
      u.zakres = "reklamy";
      var m = V(u.m);
      return u.zakres = r, m;
    })(), i = t.lista.filter(function(r) {
      return r.stan === "wyzej" || r.stan === "rozwoj";
    }).length, o = "Skuteczność ofertowa " + K(t.U, t.n) + " — " + (i ? "u części zespołu różnica jest większa niż zwykłe wahania" : "różnice między osobami mieszczą się w zwykłych wahaniach"), l = u.zakres === "reklamy" ? "Przy " + t.n + " rozmowach o ofercie z reklam zakresy są szerokie. Na wszystkich rozmowach (" + n.n + ") porównanie jest pewniejsze." : "Wszystkie rozmowy o ofercie " + a.wD + ", także telefony bez śladu reklamy.", c = 100 * t.sr, s = '<div class="os-g" aria-hidden="true"><span class="pusta"></span><span class="pusta"></span><div class="os-os"><span style="left:0;transform:none">0%</span><span style="left:50%">50%</span><span style="left:100%;transform:translateX(-100%)">100%</span></div><span class="pusta"></span></div>';
    return t.lista.forEach(function(r) {
      var m = ya[r.stan], w = r.n ? 100 * r.U / r.n : 0;
      s += '<div class="os-w"><button type="button" class="os-imie" data-r="' + r.id + '" aria-label="' + T(r.imie) + ': otwórz rozmowy o ofercie">' + T(r.imie) + ' <span aria-hidden="true">›</span></button><div class="os-proc"><span class="w num">' + K(r.U, r.n) + '</span><span class="sub num">' + r.U + " z " + r.n + '</span></div><div class="os-tor" role="img" aria-label="' + K(r.U, r.n) + (r.zak ? ", zakres " + Math.round(100 * r.zak[0]) + "–" + Math.round(100 * r.zak[1]) + "%" : "") + ", średnia kliniki " + Math.round(c) + '%">' + (r.zak ? '<i class="zak" style="left:' + (100 * r.zak[0]).toFixed(1) + "%;width:" + (100 * (r.zak[1] - r.zak[0])).toFixed(1) + '%"></i>' : "") + '<i class="sr" style="left:' + c.toFixed(1) + '%"></i>' + (r.n ? '<i class="pkt" style="left:' + w.toFixed(1) + '%"></i>' : "") + '</div><div class="os-kon"><span class="ocena ' + m[1] + '">' + m[0] + "</span>" + (r.O ? '<span class="sub">' + r.O + " " + E(r.O, "pacjent", "pacjentów", "pacjentów") + " do oddzwonienia</span>" : "") + "</div></div>";
    }), s += '<div class="os-w razem"><span>Klinika razem</span><div class="os-proc"><span class="w num">' + K(t.U, t.n) + '</span><span class="sub num">' + t.U + " z " + t.n + '</span></div><div class="os-tor" role="img" aria-label="Średnia kliniki ' + Math.round(c) + '%"><i class="sr" style="left:' + c.toFixed(1) + '%"></i></div><div class="os-kon"><span class="sub">' + (t.n - t.U) + " " + E(t.n - t.U, "pacjent", "pacjentów", "pacjentów") + " do oddzwonienia</span></div></div>", '<section class="karta" aria-labelledby="t-osoby"><div class="karta-head"><div><span class="lbl">Skuteczność ofertowa w podziale na osoby</span><h2 id="t-osoby">' + o + '</h2><span class="sub">' + l + '</span></div><div class="seg" role="group" aria-label="Które rozmowy"><button type="button" data-zakres="reklamy" aria-pressed="' + (u.zakres === "reklamy") + '">Z reklam (' + e.n + ')</button><button type="button" data-zakres="wszystkie" aria-pressed="' + (u.zakres === "wszystkie") + '">Wszystkie (' + n.n + ')</button></div></div><div class="osoby">' + s + '</div><div class="legenda"><span><i style="background:var(--c-umow);border-radius:50%"></i>wynik osoby</span><span><i style="background:var(--fg);width:2px;border-radius:0"></i>średnia kliniki</span><span><i style="background:var(--c-odb);opacity:.3"></i>zakres, w którym wynik prawdopodobnie leży — im mniej rozmów, tym szerszy</span><span>Kolejność alfabetyczna. Skuteczność ofertowa = umówione ÷ rozmowy, w których padła oferta.</span></div></section>';
  }
  function za(t) {
    var a = u.m, n = V(a), e = n.lista.filter(function(s) {
      return s.id === t;
    })[0];
    if (e) {
      var i = [];
      pa(a).forEach(function(s) {
        ra(s, a).forEach(function(r) {
          r.rej === t && (r.wynik === "u" || r.wynik === "o") && i.push(Object.assign({ kamp: s.nazwa }, r));
        });
      }), i.sort(function(s, r) {
        return r.dzien - s.dzien || r.godz - s.godz || r.min - s.min;
      });
      var o = ya[e.stan], l = e.stan === "wyzej" ? "Wynik powyżej średniej kliniki przy tej liczbie rozmów. Te rozmowy to dobry materiał do wspólnego odsłuchu w zespole." : e.stan === "rozwoj" ? "Temat do rozwoju: propozycja konkretnego terminu w trakcie rozmowy. " + e.O + " " + E(e.O, "pacjent pytał", "pacjentów pytało", "pacjentów pytało") + " o wizytę i nie " + E(e.O, "dostał", "dostało", "dostało") + " terminu — to lista do oddzwonienia na ten tydzień." : "Wynik w granicach średniej kliniki. Przy " + e.n + " " + E(e.n, "rozmowie", "rozmowach", "rozmowach") + " różnica jest za mała, żeby ją oceniać.", c = M("#szuflada");
      c.innerHTML = '<div class="sz-head"><div class="rz"><div style="display:grid;gap:4px;min-width:0"><span class="lbl">' + (u.zakres === "reklamy" ? "Rozmowy o ofercie z reklam" : "Wszystkie rozmowy o ofercie") + " · " + L[a].nazwa + '</span><h2 id="sz-tytul">' + T(e.imie) + '</h2></div><button class="zamknij" type="button" aria-label="Zamknij" data-zamknij>×</button></div><div><span class="ocena ' + o[1] + '">' + o[0] + '</span></div></div><div class="sz-body"><div class="sz-liczby"><div><span class="lbl">O ofercie</span><span class="w num">' + e.n + '</span><span class="sub">rozmów</span></div><div><span class="lbl">Umówione</span><span class="w num">' + e.U + '</span><span class="sub">wizyt</span></div><div><span class="lbl">Skuteczność</span><span class="w num">' + K(e.U, e.n) + '</span><span class="sub">średnia ' + K(n.U, n.n) + '</span></div><div><span class="lbl">Bez terminu</span><span class="w num">' + e.O + '</span><span class="sub">do oddzwonienia</span></div></div><div class="rada">' + l + '</div><div style="display:grid;gap:8px"><span class="lbl">Rozmowy o ofercie (' + i.length + ')</span><div class="przewin"><table class="rozmowy"><thead><tr><th scope="col">Kiedy</th><th scope="col" style="text-align:left">Źródło</th><th scope="col" style="text-align:left">Temat (MAIA)</th><th scope="col">Wynik</th></tr></thead><tbody>' + i.map(function(s) {
        return '<tr><td class="num" style="text-align:left">' + String(s.dzien).padStart(2, "0") + "." + s.mies + " " + s.godz + ":" + String(s.min).padStart(2, "0") + '</td><td style="text-align:left">' + T(s.kamp) + '</td><td style="text-align:left">' + T(s.temat) + (s.odd ? ' <span class="sub">· oddzwoniliśmy</span>' : "") + '</td><td><span class="wyn ' + s.wynik + '">' + (s.wynik === "u" ? "Umówiona" : "Bez terminu") + "</span></td></tr>";
      }).join("") + '</tbody></table></div></div><div class="btny"><button class="btn" type="button" data-akcja="rozmowy-osoby">Otwórz w Rozmowach</button><button class="btn drugi" type="button" data-zamknij>Zamknij</button></div><div class="komunikat" id="kom-sz" role="status"></div></div>', S = document.activeElement, c.removeAttribute("inert"), c.classList.add("on"), c.setAttribute("aria-hidden", "false"), M("#tlo").classList.add("on"), M(".zamknij", c).focus();
    }
  }
  function Ba(t, a) {
    var n = t.filter(function(s) {
      return s.kosztZnany && s.U > 0;
    }).sort(function(s, r) {
      return s.kU - r.kU;
    }), e = "Mapa kampanii";
    if (n.length > 1 && a.UZn) {
      for (var i = 0, o = 0, l = 0, c = 0; c < n.length && (i += n[c].U, o += n[c].wyd, l++, !(i / a.UZn >= 0.6)); c++)
        ;
      e = l + " " + E(l, "kampania daje", "kampanie dają", "kampanii daje") + " " + Math.round(100 * i / a.UZn) + "% umówionych za " + Math.round(100 * o / a.wydZn) + "% budżetu";
    }
    return '<section class="karta wyk" aria-labelledby="t-mapa"><div><span class="lbl">Wydatek a umówione</span><h2 id="t-mapa">' + e + '</h2></div><div id="mapa"></div><div class="legenda"><span><i style="background:var(--fg);border-radius:50%"></i>Google Ads</span><span><i style="box-shadow:inset 0 0 0 2px var(--fg);border-radius:50%"></i>Meta</span><span>Wielkość kółka = liczba telefonów. Linie przerywane = ten sam koszt wizyty.</span></div></section>';
  }
  function ma(t, a) {
    var n = M("#mapa");
    if (!n) return;
    var e = Math.max(300, n.clientWidth), i = e < 480, o = i ? 320 : 280, l = 40, c = 24, s = 16, r = 36, m = t.filter(function(y) {
      return y.kosztZnany;
    }), w = Math.max.apply(null, m.map(function(y) {
      return y.wyd;
    }).concat([1e3])) * 1.15, h = Math.max.apply(null, m.map(function(y) {
      return y.U;
    }).concat([4])) * 1.25;
    w = Math.ceil(w / 500) * 500, h = Math.ceil(h / 2) * 2;
    function b(y) {
      return l + (e - l - c) * y / w;
    }
    function k(y) {
      return s + (o - s - r) * (1 - y / h);
    }
    for (var z = '<svg viewBox="0 0 ' + e + " " + o + '" height="' + o + '" role="img" aria-label="Wykres: wydatek kampanii a liczba umówionych wizyt">', g = 0; g <= w; g += w / 4)
      z += '<line x1="' + b(g) + '" x2="' + b(g) + '" y1="' + s + '" y2="' + (o - r) + '" stroke="var(--border)"/><text x="' + b(g) + '" y="' + (o - r + 18) + '" text-anchor="middle">' + (g ? D(g) + " zł" : "0") + "</text>";
    for (var v = 0; v <= h; v += h / 4)
      z += '<line x1="' + l + '" x2="' + (e - c) + '" y1="' + k(v) + '" y2="' + k(v) + '" stroke="var(--border)"/><text x="' + (l - 8) + '" y="' + (k(v) + 4) + '" text-anchor="end">' + v + "</text>";
    [200, 400, 800].forEach(function(y) {
      var j = Math.min(w, h * y), x = j / y;
      z += '<line x1="' + b(0) + '" y1="' + k(0) + '" x2="' + b(j) + '" y2="' + k(x) + '" stroke="var(--faint)" stroke-dasharray="4 4"/><text x="' + (b(j) - 4) + '" y="' + (k(x) - 6) + '" text-anchor="end">' + y + " zł/wizyta</text>";
    });
    var I = Math.max.apply(null, m.map(function(y) {
      return y.T;
    }).concat([1]));
    m.forEach(function(y) {
      var j = (i ? 4 : 6) + (i ? 8 : 12) * Math.sqrt(y.T / I), x = b(y.wyd), Z = k(y.U);
      z += '<g class="wezel"' + (i ? ' style="cursor:default"' : ' tabindex="0" role="button"') + ' data-k="' + y.id + '" aria-label="' + T(y.nazwa) + ": " + U(y.wyd) + ", " + y.U + ' umówionych"><circle cx="' + x + '" cy="' + Z + '" r="' + j + '" fill="' + (y.plat === "google" ? "var(--fg)" : "var(--surface)") + '" stroke="var(--fg)" stroke-width="2"/><text class="ciemny halo" x="' + (x + j + 6) + '" y="' + (Z + 4) + '" style="paint-order:stroke;stroke:var(--surface);stroke-width:4px"' + (x + j + 150 > e ? ' text-anchor="end" dx="' + (-2 * j - 12) + '"' : "") + ">" + (i ? T(y.krotka) : T(y.nazwa.split(" — ")[0]) + (y.nazwa.indexOf(" — ") > 0 ? " · " + T(y.nazwa.split(" — ")[1]) : "")) + "</text></g>";
    }), z += '<text x="' + l + '" y="' + (s - 4) + '">umówione</text></svg>', n.innerHTML = z;
    var W = G(".wezel circle", n).map(function(y) {
      var j = +y.getAttribute("cx"), x = +y.getAttribute("cy"), Z = +y.getAttribute("r");
      return { g: y.parentNode, x: j - Z, y: x - Z, w: 2 * Z, h: 2 * Z, cx: j, cy: x, r: Z };
    }), _ = W.map(function(y) {
      return y;
    });
    function B(y) {
      return _.some(function(j) {
        return y.x < j.x + j.w + 2 && j.x < y.x + y.w + 2 && y.y < j.y + j.h + 2 && j.y < y.y + y.h + 2;
      }) || y.x < l || y.x + y.w > e - 2;
    }
    W.forEach(function(y) {
      var j = y.g.querySelector("text");
      j.removeAttribute("dx");
      for (var x = [["start", y.cx + y.r + 6, y.cy + 4], ["end", y.cx - y.r - 6, y.cy + 4], ["middle", y.cx, y.cy - y.r - 6], ["middle", y.cx, y.cy + y.r + 14], ["start", y.cx + y.r + 4, y.cy + 18], ["end", y.cx - y.r - 4, y.cy - 10], ["end", y.cx - y.r - 4, y.cy + 18]], Z = null, F = 0; F < x.length; F++) {
        j.setAttribute("text-anchor", x[F][0]), j.setAttribute("x", x[F][1]), j.setAttribute("y", x[F][2]);
        var d = j.getBBox();
        if (Z = { x: d.x, y: d.y, w: d.width, h: d.height }, !B(Z)) break;
      }
      _.push(Z);
    }), i || G(".wezel", n).forEach(function(y) {
      y.addEventListener("click", function() {
        $(y.dataset.k);
      }), y.addEventListener("keydown", function(j) {
        (j.key === "Enter" || j.key === " ") && (j.preventDefault(), $(y.dataset.k));
      });
    });
  }
  function wa() {
    var t = u.p === "wszystkie" ? ["google", "meta"] : [u.p], a = [0, 1, 2, 3].map(function(n) {
      var e = { m: ea.google[n].m, wyd: 0, U: 0 };
      return t.forEach(function(i) {
        e.wyd += ea[i][n].wyd, e.U += ea[i][n].U;
      }), e;
    });
    return H.forEach(function(n) {
      if (!(H.indexOf(n) > H.indexOf(u.m))) {
        var e = Y(P(n));
        a.push({ m: ba[n], wyd: e.wydZn, U: e.UZn, akt: n === u.m });
      }
    }), a.forEach(function(n) {
      n.kU = n.U ? n.wyd / n.U : null;
    }), a;
  }
  function Za() {
    var t = wa(), a = t[t.length - 1], n = Math.min.apply(null, t.filter(function(i) {
      return i.kU;
    }).map(function(i) {
      return i.kU;
    })), e = a.kU ? "Wizyta z reklamy kosztuje " + U(a.kU) + (Math.round(a.kU) === Math.round(n) && t.length > 2 ? " — najmniej od " + t.length + " miesięcy" : "") : "Trend kosztu wizyty";
    return '<section class="karta wyk" aria-labelledby="t-trend"><div><span class="lbl">Ostatnie miesiące</span><h2 id="t-trend">' + e + '</h2></div><div id="trend"></div><div class="legenda"><span><i style="background:var(--c-umow)"></i>umówione z reklam</span><span><i style="background:var(--fg);height:2px;border-radius:0;vertical-align:3px"></i>koszt wizyty</span></div></section>';
  }
  function ka() {
    var t = M("#trend");
    if (t) {
      var a = wa(), n = Math.max(300, t.clientWidth), e = 280, i = 12, o = 12, l = 24, c = 28, s = (n - i - o) / a.length, r = Math.max.apply(null, a.map(function(v) {
        return v.U;
      })) * 1.25, m = Math.max.apply(null, a.map(function(v) {
        return v.kU || 0;
      })) * 1.15, w = (e - l - c) * 0.42, h = l, b = (e - l - c) * 0.42, k = '<svg viewBox="0 0 ' + n + " " + e + '" height="' + e + '" role="img" aria-label="Umówione z reklam i koszt wizyty w kolejnych miesiącach">', z = e - c;
      k += '<line x1="' + i + '" x2="' + (n - o) + '" y1="' + z + '" y2="' + z + '" stroke="var(--border)"/>';
      var g = [];
      a.forEach(function(v, I) {
        var W = i + s * I + s / 2, _ = Math.min(36, s * 0.5), B = w * v.U / r;
        k += '<rect x="' + (W - _ / 2) + '" y="' + (z - B) + '" width="' + _ + '" height="' + B + '" rx="3" fill="var(--c-umow)" fill-opacity="' + (v.akt ? 1 : 0.45) + '"/>', k += '<text x="' + W + '" y="' + (z - B - 6) + '" text-anchor="middle"' + (v.akt ? ' class="ciemny"' : "") + ">" + v.U + "</text>", k += '<text x="' + W + '" y="' + (e - 8) + '" text-anchor="middle"' + (v.akt ? ' class="ciemny"' : "") + ">" + v.m + "</text>", v.kU && g.push([W, h + b * (1 - v.kU / m) + 8, v]);
      }), k += '<path d="' + g.map(function(v, I) {
        return (I ? "L" : "M") + v[0].toFixed(1) + " " + v[1].toFixed(1);
      }).join("") + '" fill="none" stroke="var(--fg)" stroke-width="2"/>', g.forEach(function(v, I) {
        var W = I === g.length - 1;
        k += '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="' + (W ? 5 : 3) + '" fill="' + (W ? "var(--fg)" : "var(--surface)") + '" stroke="var(--fg)" stroke-width="2"/>', (W || I === 0) && (k += '<text x="' + v[0] + '" y="' + (v[1] - 10) + '" text-anchor="' + (W ? "end" : "start") + '" class="ciemny">' + U(v[2].kU) + "</text>");
      }), k += "</svg>", t.innerHTML = k;
    }
  }
  function Ka() {
    var t = ca[u.m];
    if (!t) return "";
    var a = H[H.indexOf(u.m) - 1], n = a ? ca[a] : null, e = t.pokaz - t.accept - t.ustaw - t.reject, i = [["Akceptuje wszystko", t.accept, "var(--c-umow)"], ["Wybiera w ustawieniach", t.ustaw, "var(--c-odb)"], ["Tylko niezbędne", t.reject, "var(--c-strata)"], ["Bez decyzji", e, "var(--c-tel)"]], o = Math.round(10 * e / t.pokaz), l = o + " na 10 pokazań banera kończy się bez decyzji", c = n ? da(t.accept, t.pokaz, n.accept, n.pokaz, L[a].nazwa) : "";
    return '<section class="karta" aria-labelledby="t-zgody"><div class="karta-head"><div><span class="lbl">Zgoda na pomiar · baner cookies</span><h2 id="t-zgody">' + l + '</h2><span class="sub">Baner Tamai na stronie kliniki, ' + L[u.m].nazwa + " · " + D(t.pokaz) + ' pokazań · liczone bez ciasteczek i bez adresów IP · dotyczy całej strony, nie jednej kampanii</span></div></div><div class="zg-pasek" role="img" aria-label="' + i.map(function(s) {
      return s[0] + " " + K(s[1], t.pokaz);
    }).join(", ") + '">' + i.map(function(s) {
      return s[1] ? '<i style="flex:' + s[1] + " 1 0;background:" + s[2] + '"></i>' : "";
    }).join("") + '</div><div class="zg-kafle">' + i.map(function(s, r) {
      return '<div><span class="lbl"><i style="background:' + s[2] + '"></i>' + s[0] + '</span><span class="w num">' + K(s[1], t.pokaz) + '</span><span class="sub num">' + D(s[1]) + " " + E(s[1], "pokazanie", "pokazania", "pokazań") + "</span>" + (r === 0 ? c : "") + "</div>";
    }).join("") + '</div><ul class="zg-skutki"><li><strong>GA4 i Piksel Mety widzą tylko osoby, które zaakceptowały.</strong> Dlatego platformy pokazują mniej wejść niż kliknięć w reklamę.</li><li><strong>Telefony z reklam liczymy także bez zgody</strong>, jeśli klinika włączyła pomiar bez pamięci (Ustawienia → Śledzenie źródeł → Zgoda na pomiar).</li><li>Osoba, która obejrzy trzy podstrony bez decyzji, liczy się jako trzy pokazania — odsetek akceptacji liczony na osobę jest wyższy.</li></ul></section>';
  }
  function Ca(t, a, n) {
    var e = a.T + n.T, i = Math.round(100 * a.T / e);
    return '<section class="karta" aria-labelledby="t-pomiar"><div><span class="lbl">Jak liczymy</span><h2 id="t-pomiar">' + i + '% telefonów kliniki da się przypisać do kampanii</h2></div><div class="pomiar"><div style="display:grid;gap:8px"><div class="pasek" role="img" aria-label="' + a.T + " z " + e + ' telefonów ma ślad kampanii"><b style="width:' + i + '%"></b></div><div class="legenda"><span><i style="background:var(--c-umow)"></i>ze śladem kampanii: ' + a.T + '</span><span><i style="background:var(--c-tel)"></i>bez śladu reklamy: ' + n.T + '</span></div><span class="sub">Część telefonów bez śladu to też pacjenci z reklam — zapamiętali numer albo zadzwonili z wizytówki. Dlatego koszt wizyty z reklamy to górna granica: naprawdę jest taki albo niższy.</span></div><ul><li><strong>Skuteczność ofertowa</strong> = umówione ÷ rozmowy, w których padła oferta (pacjent pytał o wizytę lub cenę albo dostał propozycję terminu). Rozmowy administracyjne nie wchodzą do mianownika.</li><li><strong>Telefony, rozmowy i umówienia</strong> liczymy z centrali i z rozmów, które ocenia MAIA — nie z pikseli Google ani Mety.</li><li><strong>Google i Meta raportują własne „konwersje”</strong> i liczą je inaczej (kliknięcie w numer, okno 30 dni). Pokazujemy je w szczegółach kampanii, nigdy w sumie.</li><li><strong>„W granicach wahań”</strong> znaczy, że zmiana względem poprzedniego miesiąca jest mniejsza niż zwykłe wahania przy tej liczbie rozmów.</li></ul></div></section>';
  }
  var S = null;
  function La(t) {
    return function() {
      return t = (t * 1103515245 + 12345) % 2147483648, t / 2147483648;
    };
  }
  var oa = {};
  function ra(t, a) {
    var n = t.id + "|" + a;
    if (oa[n]) return oa[n];
    var e = La(t.id.charCodeAt(0) * 97 + t.id.charCodeAt(1) * 13 + (a === "2026-09" ? 7 : 3)), i = [], o, l = (na[a] || {})[t.id] || {};
    function c(w) {
      var h = [];
      J.forEach(function(g) {
        for (var v = (l[g.id] || [0, 0])[w], I = 0; I < v; I++) h.push(g.id);
      });
      for (var b = h.length - 1; b > 0; b--) {
        var k = Math.floor(e() * (b + 1)), z = h[b];
        h[b] = h[k], h[k] = z;
      }
      return h;
    }
    var s = c(0), r = c(1);
    for (o = 0; o < t.U; o++) i.push({ wynik: "u", odd: o < t.cU, rej: s[o] || null });
    for (o = 0; o < t.O; o++) i.push({ wynik: "o", odd: o < t.cO, rej: r[o] || null });
    for (o = 0; o < t.I; o++) i.push({ wynik: "i", odd: o < t.cI, rej: J[(o + t.id.length) % J.length].id });
    for (o = 0; o < t.B; o++) i.push({ wynik: "b", odd: !1, rej: null });
    var m = a === "2026-09" ? "09" : "08";
    return i.forEach(function(w) {
      w.dzien = 1 + Math.floor(e() * (m === "09" ? 30 : 31)), w.godz = 8 + Math.floor(e() * 10), w.min = Math.floor(e() * 60), w.tel = "••• ••• " + String(100 + Math.floor(e() * 900)), w.czas = w.wynik === "b" ? null : 1 + Math.floor(e() * 7) + ":" + String(Math.floor(e() * 60)).padStart(2, "0"), w.temat = w.wynik === "i" ? la[Math.floor(e() * la.length)] : w.wynik === "b" ? "—" : t.tematy[Math.floor(e() * t.tematy.length)], w.mies = m;
    }), i.sort(function(w, h) {
      return h.dzien - w.dzien || h.godz - w.godz || h.min - w.min;
    }), oa[n] = i, i;
  }
  function Ra(t) {
    var a = J.filter(function(n) {
      return n.id === t;
    })[0];
    return a ? a.imie : "—";
  }
  function $(t) {
    var a = P(u.m), n = a.filter(function(s) {
      return s.id === t;
    })[0];
    if (n) {
      var e = Y(a), i = ia(n, e), o = ra(n, u.m), l = { u: "Umówiona", o: "Oferta bez terminu", i: "Inna sprawa", b: "Bez kontaktu" }, c = M("#szuflada");
      c.innerHTML = '<div class="sz-head"><div class="rz"><div style="display:grid;gap:4px;min-width:0"><span class="plat ' + n.plat + '"><i></i>' + (n.plat === "google" ? "Google Ads" : "Meta") + " · " + T(n.typ) + '</span><h2 id="sz-tytul">' + T(n.nazwa) + '</h2></div><button class="zamknij" type="button" aria-label="Zamknij" data-zamknij>×</button></div><div><span class="ocena ' + i.c + '">' + i.t + '</span></div></div><div class="sz-body"><div class="sz-liczby"><div><span class="lbl">Telefony</span><span class="w num">' + n.T + '</span><span class="sub">' + (n.kT ? U(n.kT) + " / tel." : "koszt: brak danych") + '</span></div><div><span class="lbl">Rozmowy</span><span class="w num">' + n.R + '</span><span class="sub">' + n.C + ' po oddzwonieniu</span></div><div><span class="lbl">O ofercie</span><span class="w num">' + n.oferta + '</span><span class="sub">' + n.O + ' bez terminu</span></div><div><span class="lbl">Umówione</span><span class="w num">' + n.U + '</span><span class="sub">' + K(n.U, n.oferta) + " z oferty" + (n.kU ? " · " + U(n.kU) : "") + "</span></div></div>" + (i.w ? '<div class="rada"><strong>Co warto zrobić.</strong> ' + i.w + "</div>" : "") + '<div style="display:grid;gap:4px"><span class="lbl">Platforma o sobie</span><span class="sub">' + (n.plat === "google" ? "Google Ads pokazuje " + Math.round(n.T * 1.6) + " „konwersji” — liczy też samo kliknięcie w numer na stronie, także bez rozmowy." : "Meta pokazuje " + Math.round(n.T * 1.4) + " „kontaktów” w oknie 7 dni od kliknięcia — liczy też wiadomości i kliknięcia w numer.") + ' Do kosztów bierzemy tylko rozmowy z centrali.</span></div><div style="display:grid;gap:8px"><span class="lbl">Rozmowy z tej kampanii (' + o.length + ')</span><div class="przewin"><table class="rozmowy"><thead><tr><th scope="col">Kiedy</th><th scope="col" class="tel">Pacjent</th><th scope="col" class="cz">Czas</th><th scope="col" style="text-align:left">Osoba</th><th scope="col" style="text-align:left">Temat (MAIA)</th><th scope="col">Wynik</th></tr></thead><tbody>' + o.map(function(s) {
        return '<tr><td class="num" style="text-align:left">' + String(s.dzien).padStart(2, "0") + "." + s.mies + " " + s.godz + ":" + String(s.min).padStart(2, "0") + '</td><td class="num tel">' + s.tel + '</td><td class="num cz">' + (s.czas || "—") + '</td><td style="text-align:left;white-space:nowrap">' + T(Ra(s.rej)) + '</td><td style="text-align:left">' + T(s.temat) + (s.odd ? ' <span class="sub">· oddzwoniliśmy</span>' : "") + '</td><td><span class="wyn ' + s.wynik + '">' + l[s.wynik] + "</span></td></tr>";
      }).join("") + '</tbody></table></div></div><div class="btny"><button class="btn" type="button" data-akcja="rozmowy">Otwórz w Rozmowach</button><button class="btn drugi" type="button" data-zamknij>Zamknij</button></div><div class="komunikat" id="kom-sz" role="status"></div></div>', S = document.activeElement, c.removeAttribute("inert"), c.classList.add("on"), c.setAttribute("aria-hidden", "false"), M("#tlo").classList.add("on"), M(".zamknij", c).focus();
    }
  }
  function ta() {
    var t = M("#szuflada");
    t.classList.contains("on") && (t.classList.remove("on"), t.setAttribute("aria-hidden", "true"), t.setAttribute("inert", ""), M("#tlo").classList.remove("on"), S && S.focus && S.focus());
  }
  document.addEventListener("click", function(t) {
    var a = t.target.closest("button,[data-k],[data-zamknij]");
    if (!a) {
      t.target.id === "tlo" && ta();
      return;
    }
    if (a.dataset.m)
      u.m = a.dataset.m, q();
    else if (a.dataset.p)
      u.p = a.dataset.p, q();
    else if (a.dataset.stan)
      u.stan = a.dataset.stan, q();
    else if (a.dataset.zakres) {
      u.zakres = a.dataset.zakres, q();
      var n = M('[data-zakres="' + u.zakres + '"]');
      n && n.focus();
    } else if (a.dataset.r)
      za(a.dataset.r);
    else if (a.dataset.sort) {
      var e = a.dataset.sort;
      u.sort === e ? u.dir = -u.dir : (u.sort = e, u.dir = e === "kU" || e === "kT" || e === "nazwa" ? 1 : -1), q();
      var i = M('th button[data-sort="' + e + '"]');
      i && i.focus();
    } else a.hasAttribute("data-zamknij") ? ta() : a.dataset.akcja === "rozmowy" ? M("#kom-sz").textContent = "W aplikacji otworzy się lista Rozmów z filtrem tej kampanii i tego miesiąca." : a.dataset.akcja === "rozmowy-osoby" ? M("#kom-sz").textContent = "W aplikacji otworzy się lista Rozmów tej osoby z filtrem „w sprawie oferty” i tego miesiąca." : a.dataset.akcja === "podlacz" ? M("#kom-pusty").textContent = "W aplikacji otworzy się kreator: Ustawienia → Kanały i źródła → Reklamy." : a.dataset.akcja === "jak" ? M("#kom-pusty").textContent = "Każda kampania dostaje swój numer na stronie kliniki. Telefon na ten numer przypisujemy do kampanii, a MAIA ocenia, czy rozmowa skończyła się wizytą." : a.dataset.k && (a.tagName === "TR" || a.tagName === "BUTTON") && $(a.dataset.k);
  }), M("#tlo").addEventListener("click", ta), document.addEventListener("keydown", function(t) {
    t.key === "Escape" && ta();
    var a = t.target.closest && t.target.closest("tbody tr[data-k]");
    a && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), $(a.dataset.k));
    var n = M("#szuflada");
    if (t.key === "Tab" && n.classList.contains("on")) {
      var e = G('button,[tabindex="0"]', n);
      if (!e.length) return;
      var i = e[0], o = e[e.length - 1];
      t.shiftKey && document.activeElement === i ? (t.preventDefault(), o.focus()) : !t.shiftKey && document.activeElement === o && (t.preventDefault(), i.focus());
    }
  }), document.addEventListener("change", function(t) {
    t.target.id === "pokaz-bez" && (u.bez = t.target.checked, sa(P(u.m)));
  });
  var va;
  window.addEventListener("resize", function() {
    clearTimeout(va), va = setTimeout(function() {
      if (u.stan === "pelny" || u.stan === "niepelny") {
        var t = P(u.m), a = Y(t);
        sa(t), ma(t, a), ka(t);
      }
    }, 120);
  }), window.__raport = { st: u, kampanie: P, suma: Y, MIES: L, KAMP: X, rozmowy: ra, render: q, OSOBY: na, REJ: J, daneOsob: V, kampAll: ua, otworzRej: za }, q();
})();
