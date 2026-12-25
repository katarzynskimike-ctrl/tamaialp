(function() {
  "use strict";
  var MIES = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"], MIES_MIEJ = ["w styczniu", "w lutym", "w marcu", "w kwietniu", "w maju", "w czerwcu", "w lipcu", "w sierpniu", "we wrześniu", "w październiku", "w listopadzie", "w grudniu"], MIES_SKR = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"], MIES_DOP = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"], BRAK = '<span class="rmv3-brak">brak danych</span>', GA = { klucz: null, odp: null, seq: 0, zmien: !1 }, GA_NOWE_DO = "2026-12-31", GA_ZRODLA = {
    google_wyszukiwanie: "Wyszukiwarka Google, bez reklam",
    google_reklamy: "Reklamy Google",
    fbig_reklamy: "Reklamy na Facebooku i Instagramie",
    fbig_posty: "Posty na Facebooku i Instagramie",
    bezposrednio: "Wpisany adres albo zakładka",
    inne_strony: "Inne strony",
    pozostale: "Pozostałe"
  };
  function dzisISO() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function jest(v) {
    return v != null && !(typeof v == "number" && !isFinite(v));
  }
  function f(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }
  function proc(k, n) {
    return jest(k) && n ? Math.round(100 * k / n) + "%" : null;
  }
  function odm(n, a, b, c) {
    if (n = Math.abs(n), n === 1) return a;
    var d = n % 10, h = n % 100;
    return d >= 2 && d <= 4 && !(h >= 12 && h <= 14) ? b : c;
  }
  function wahania(a, b) {
    return Math.abs(a - b) > 2 * Math.sqrt(a + b);
  }
  function miesiacIdx(m) {
    return Number(String(m || "").slice(5, 7)) - 1;
  }
  function wMies(m) {
    return MIES_MIEJ[miesiacIdx(m)] || "w " + String(m || "");
  }
  function dataPl(iso) {
    var m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? Number(m[3]) + " " + MIES_DOP[Number(m[2]) - 1] : String(iso || "");
  }
  function chip(tekst) {
    return '<span class="rmv3-delta">' + tekst + "</span>";
  }
  function kafel(lbl, w, sub, chipHtml, glowny, id) {
    return '<div class="rmv3-kafel' + (glowny ? " rmv3-glowny" : "") + '" data-kafel="' + id + '"><span class="rmv3-lbl">' + lbl + '</span><span class="rmv3-w num">' + w + '</span><span class="rmv3-sub">' + sub + "</span>" + chipHtml + "</div>";
  }
  function d1(x) {
    return (Math.round(x * 10) / 10).toFixed(1).replace(".", ",");
  }
  function dniTxt(od, doD) {
    var a = String(od).split("-"), b = String(doD).split("-");
    return a[1] !== b[1] ? dataPl(od) + " – " + dataPl(doD) : Number(a[2]) + (a[2] === b[2] ? "" : "–" + Number(b[2])) + " " + MIES_DOP[Number(a[1]) - 1];
  }
  function gaOkres(odp, d) {
    var o = odp.okres || {};
    return d.tryb_okresu === "zakres" ? wOkresie(d) : o.niepelny ? dniTxt(o.od, o.do) : wMies(o.miesiac);
  }
  function gaPor(odp) {
    var p = odp.poprzedni;
    if (!p) return null;
    var i = miesiacIdx(p.miesiac);
    if (!p.czesciowy) return { nazwa: MIES[i], kiedy: MIES_MIEJ[i], wobec: "wobec " + MIES_DOP[i] };
    var z = dniTxt(p.od, p.do);
    return { nazwa: z, kiedy: z, wobec: "wobec " + z };
  }
  function gaKierunek(a, b) {
    return !jest(a) || !jest(b) ? null : wahania(a, b) ? a > b ? "gora" : "dol" : "rowno";
  }
  function gaSkala(max) {
    for (var raw = Math.max((max || 0) / 3, 1), p = Math.pow(10, Math.floor(Math.log10(raw))), k = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10], i = 0; i < k.length; i++) if (k[i] * p >= raw) return k[i] * p * 3;
    return raw * 3;
  }
  function gaPct(v, max) {
    return (max ? Math.min(100, 100 * v / max) : 0).toFixed(2) + "%";
  }
  function gaLewa(i, n) {
    return ((i + 0.5) / n * 100).toFixed(3) + "%";
  }
  function gaSiatka(max) {
    return [0, 1, 2, 3].map(function(k) {
      var v = max / 3 * k;
      return "<span" + (k === 0 ? ' class="rmga-zero"' : "") + ' style="bottom:' + gaPct(v, max) + '"><i>' + f(v) + "</i></span>";
    }).join("");
  }
  function gaMiesNazwa(m) {
    return MIES[miesiacIdx(m)] + " " + String(m).slice(0, 4);
  }
  function gaKoniecNiepelny(doD) {
    var a = String(doD || "").split("-").map(Number);
    return a.length === 3 && a[2] < new Date(Date.UTC(a[0], a[1], 0)).getUTCDate();
  }
  function gaKiedyPobrane(ms) {
    if (!ms) return "";
    var t = new Date(ms), iso = t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
    return dataPl(iso) + " o " + ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2);
  }
  function gaNowe() {
    return dzisISO() <= GA_NOWE_DO ? '<span class="rmga-nowe">Nowe</span>' : "";
  }
  function gaGlowa(lbl, id, tytul, sub) {
    return '<div class="rmv3-glowa"><div><div class="rmga-lbl-wiersz"><span class="rmv3-lbl">' + lbl + "</span>" + gaNowe() + '</div><h2 id="' + id + '">' + tytul + "</h2>" + (sub ? '<p class="rmv3-sub">' + sub + "</p>" : "") + "</div></div>";
  }
  function gaBezDopisku(lista) {
    var ogon = {}, re = /\s+[|\-–·]\s+([^|\-–·]+)$/;
    lista.forEach(function(s) {
      var m = s.tytul && s.tytul.match(re);
      m && (ogon[m[1]] = (ogon[m[1]] || 0) + 1);
    });
    var wspolny = Object.keys(ogon).filter(function(k) {
      return ogon[k] >= 2;
    })[0];
    return lista.map(function(s) {
      var t = s.tytul || "";
      if (wspolny) {
        var m = t.match(re);
        m && m[1] === wspolny && t.length > m[0].length && (t = t.slice(0, t.length - m[0].length));
      }
      return { sciezka: s.sciezka, tytul: t, odslony: s.odslony };
    });
  }
  function gaTabela(naglowki, wiersze) {
    return '<details class="rmga-tabela"><summary>Pokaż dane w tabeli</summary><div class="rmga-tabela-wrap rmv3-przewin"><table class="tbl-scroll"><thead><tr>' + naglowki.map(function(n) {
      return '<th scope="col">' + n + "</th>";
    }).join("") + "</tr></thead><tbody>" + wiersze.map(function(w) {
      return '<tr><th scope="row">' + w[0] + "</th>" + w.slice(1).map(function(v) {
        return '<td class="num">' + v + "</td>";
      }).join("") + "</tr>";
    }).join("") + "</tbody></table></div></details>";
  }
  function gaWart(v, fmt) {
    return jest(v) ? (fmt || f)(v) : "brak danych";
  }
  function gaBezCzola(lista) {
    for (var p = -1, i = 0; i < lista.length; i++) if (lista[i] > 0) {
      p = i;
      break;
    }
    return lista.map(function(v, i2) {
      return p < 0 || i2 < p || !jest(v) ? null : v;
    });
  }
  function hStronaStopka(odp) {
    var kiedy = gaKiedyPobrane(odp.pobrane_at);
    return '<div class="rmga-stopka"><span class="rmv3-sub">Usługa Google Analytics <span class="num">' + esc(odp.property_id || "") + "</span>" + (kiedy ? " · dane pobrane " + esc(kiedy) : "") + '</span><button class="rmv3-btn rmv3-drugi" type="button" data-akcja="ga-zmien" aria-expanded="' + GA.zmien + '">Zmień usługę</button></div>' + (GA.zmien ? gaFormularz(odp.property_id, "Zapisz i pokaż dane") : "");
  }
  function gaFormularz(wartosc, przycisk) {
    return '<form class="rmga-form" data-akcja="ga-zapisz" novalidate><label class="rmga-pole"><span class="rmv3-lbl">Numer usługi Google Analytics</span><input name="numer" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" placeholder="np. 312345678" value="' + esc(wartosc || "") + '" aria-describedby="rmga-blad"></label><button class="rmv3-btn" type="submit">' + przycisk + '</button><p class="rmga-blad" id="rmga-blad" role="alert" hidden></p></form>';
  }
  function hStronaGa(odp, d) {
    var D = odp.dane, P = D.poprzednie, por = P ? gaPor(odp) : null, kiedy = gaOkres(odp, d), o = odp.okres || {}, dO = P ? gaKierunek(D.odwiedziny, P.odwiedziny) : null, zm = P && P.odwiedziny ? Math.round(100 * (D.odwiedziny - P.odwiedziny) / P.odwiedziny) : null, tyt = "Strona miała " + f(D.odwiedziny) + " " + odm(D.odwiedziny, "odwiedziny", "odwiedziny", "odwiedzin") + (d.tryb_okresu === "zakres" || o.niepelny ? " " + esc(kiedy) : "");
    por && dO === "rowno" ? tyt += ", podobnie jak " + esc(por.kiedy) : por && dO && zm && (tyt += ", o " + Math.abs(zm) + "% " + (zm > 0 ? "więcej" : "mniej") + " niż " + esc(por.kiedy));
    var sub = "Dane do " + esc(dataPl(o.do)) + "." + (o.niepelny ? " Liczby z dwóch ostatnich dni mogą się jeszcze zmienić." : "") + " Google Analytics nie liczy osób, które odrzuciły ciasteczka, więc faktyczny ruch jest wyższy.";
    odp.nieaktualne && (sub = "<strong>Google Analytics chwilowo nie odpowiada, pokazujemy dane pobrane " + esc(gaKiedyPobrane(odp.pobrane_at)) + ".</strong> " + sub);
    var fbig = 0, posty = 0;
    (D.zrodla || []).forEach(function(z) {
      (z.klucz === "fbig_reklamy" || z.klucz === "fbig_posty") && (fbig += z.odwiedziny), z.klucz === "fbig_posty" && (posty = z.odwiedziny);
    });
    var na100 = jest(D.telefony) && D.odwiedziny ? 100 * D.telefony / D.odwiedziny : null, na100p = P && jest(D.telefony_poprzednio) && P.odwiedziny ? 100 * D.telefony_poprzednio / P.odwiedziny : null, kafle = [
      kafel(
        "Odwiedziny",
        f(D.odwiedziny),
        o.niepelny ? "do " + esc(dataPl(o.do)) : "sesje na stronie",
        P && por ? chip(esc(por.nazwa) + ": " + f(P.odwiedziny) + " · " + (dO === "rowno" ? "w granicach wahań" : dO === "gora" ? "wyżej" : "niżej")) : "",
        !1,
        "ga-odwiedziny"
      ),
      kafel("Osoby", f(D.osoby), "pierwszy raz na stronie: " + f(D.nowe_osoby), "", !1, "ga-osoby"),
      kafel("Z Facebooka i Instagrama", f(fbig), fbig ? proc(fbig, D.odwiedziny) + " odwiedzin, z postów " + f(posty) : "bez wejść z tych serwisów", "", !1, "ga-fbig"),
      kafel(
        "Telefony na 100 odwiedzin",
        jest(na100) ? d1(na100) : BRAK,
        jest(D.telefony) ? "wszystkie telefony (" + f(D.telefony) + ") ÷ " + f(D.odwiedziny) + " " + odm(D.odwiedziny, "odwiedziny", "odwiedziny", "odwiedzin") + (jest(na100p) ? "<br>" + esc(por.kiedy) + ": " + d1(na100p) : "") : "telefonów chwilowo nie policzyliśmy",
        "",
        !1,
        "ga-na100"
      )
    ].join("");
    return '<section class="rmv3-karta" aria-labelledby="rmga-tyt" data-stan-strony="dane">' + gaGlowa("Strona internetowa · Google Analytics", "rmga-tyt", tyt, sub) + '<div class="rmga-kafle4">' + kafle + "</div>" + hStronaTrend(odp, D, por) + '<div class="rmv3-dwie">' + hStronaZrodla(D, por, kiedy) + hStronaPodstrony(D, kiedy) + "</div>" + hStronaStopka(odp) + "</section>";
  }
  function hStronaTrend(odp, D, por) {
    var M = D.miesiace || [], n = M.length;
    if (!n) return "";
    var odw = gaBezCzola(M.map(function(m) {
      return m.odwiedziny;
    })), tel = gaBezCzola(M.map(function(m) {
      return m.telefony;
    })), maTel = tel.some(jest), niepelny = gaKoniecNiepelny((odp.okres || {}).do), mO = gaSkala(Math.max.apply(null, odw.map(function(v) {
      return v || 0;
    }))), mT = gaSkala(Math.max.apply(null, tel.map(function(v) {
      return v || 0;
    }))), x = function(i) {
      return (i + 0.5) * 1200 / n;
    }, y = function(v) {
      return (1e3 - v / mO * 1e3).toFixed(1);
    }, idx = [];
    odw.forEach(function(v, i) {
      jest(v) && idx.push(i);
    });
    var pelne = niepelny && idx.length > 1 && idx[idx.length - 1] === n - 1 ? idx.slice(0, -1) : idx, linia = pelne.map(function(i, k) {
      return (k ? "L" : "M") + x(i) + " " + y(odw[i]);
    }).join(" "), obszar = idx.length ? "M" + x(idx[0]) + " 1000 " + idx.map(function(i) {
      return "L" + x(i) + " " + y(odw[i]);
    }).join(" ") + " L" + x(idx[idx.length - 1]) + " 1000 Z" : "", ogon = pelne.length < idx.length ? '<path class="rmga-kreska rmga-kreska-niepelna" d="M' + x(idx[idx.length - 2]) + " " + y(odw[idx[idx.length - 2]]) + " L" + x(n - 1) + " " + y(odw[n - 1]) + '" vector-effect="non-scaling-stroke"/>' : "", ost = idx.length ? idx[idx.length - 1] : -1, etykO = ost >= 0 ? '<span class="rmga-pkt" style="left:' + gaLewa(ost, n) + ";bottom:" + gaPct(odw[ost], mO) + '" aria-hidden="true"></span><span class="rmga-etyk rmga-etyk-lewo" style="left:' + gaLewa(ost, n) + ";bottom:" + gaPct(odw[ost], mO) + '">' + f(odw[ost]) + "</span>" : "", ostT = -1;
    tel.forEach(function(v, i) {
      jest(v) && (ostT = i);
    });
    var panelT = maTel ? '<div class="rmga-pan-tyt"><i class="rmga-sw rmga-sw-k2" aria-hidden="true"></i>Telefony przychodzące do kliniki</div><div class="rmga-plot rmga-p2"><div class="rmga-siatka" aria-hidden="true">' + gaSiatka(mT) + '</div><div class="rmga-slupki" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))" aria-hidden="true">' + tel.map(function(v) {
      return "<span>" + (jest(v) ? '<i style="height:' + gaPct(v, mT) + '"></i>' : "") + "</span>";
    }).join("") + "</div>" + (ostT >= 0 ? '<span class="rmga-etyk rmga-etyk-nad" style="left:' + gaLewa(ostT, n) + ";bottom:" + gaPct(tel[ostT], mT) + '">' + f(tel[ostT]) + "</span>" : "") + "</div>" : "", nazwy = M.map(function(m, i) {
      return gaMiesNazwa(m.miesiac) + (i === n - 1 && niepelny ? " (do " + dataPl((odp.okres || {}).do) + ")" : "");
    }), kol = M.map(function(m, i) {
      var r = jest(odw[i]) && jest(tel[i]) && odw[i] ? d1(100 * tel[i] / odw[i]) : "brak danych";
      return '<div class="rmga-kol' + (i >= n / 2 ? " rmga-prawy" : "") + '"><div class="rmga-dymek"><b>' + esc(nazwy[i]) + "</b><span><em>Odwiedziny</em> " + gaWart(odw[i]) + "</span>" + (maTel ? "<span><em>Telefony</em> " + gaWart(tel[i]) + "</span><span><em>Na 100 odwiedzin</em> " + r + "</span>" : "") + "</div></div>";
    }).join(""), pierwszy = M[0].miesiac, o = odp.okres || {}, dO = por && D.poprzednie ? gaKierunek(D.odwiedziny, D.poprzednie.odwiedziny) : null, dT = por ? gaKierunek(D.telefony, D.telefony_poprzednio) : null, h3 = maTel ? "Odwiedziny strony i telefony do kliniki przez 12 miesięcy" : "Odwiedziny strony przez 12 miesięcy";
    if (dO && dT) {
      var cz = function(kto, k) {
        return kto + (k === "gora" ? " przybyło" : k === "dol" ? " ubyło" : " jest mniej więcej tyle samo");
      }, kon = function(k) {
        return k === "rowno" ? " co " + por.kiedy : " " + por.wobec;
      };
      h3 = dO === dT ? cz("Odwiedzin i telefonów", dO) + kon(dO) : cz("Odwiedzin", dO) + kon(dO) + ", a " + cz("telefonów", dT);
    }
    var czolo = !jest(odw[0]) && idx.length ? " Google Analytics zapisuje odwiedziny od " + MIES_DOP[miesiacIdx(M[idx[0]].miesiac)] + " " + M[idx[0]].miesiac.slice(0, 4) + "." : "";
    return '<div class="rmga-sekcja" data-wykres="trend"><h3 class="rmga-h3">' + esc(h3) + '</h3><p class="rmv3-sub">Od ' + MIES_DOP[miesiacIdx(pierwszy)] + " " + pierwszy.slice(0, 4) + " do " + esc(dataPl(o.do)) + " " + String(o.do || "").slice(0, 4) + "." + czolo + (maTel ? " Każdy wykres ma własną skalę, oś miesięcy jest wspólna." : "") + (niepelny ? " Ostatni miesiąc jest niepełny, stąd przerywana linia." : "") + '</p><div class="rmga-trend"><div class="rmga-pan-tyt"><i class="rmga-sw rmga-sw-linia" aria-hidden="true"></i>Odwiedziny strony</div><div class="rmga-plot rmga-p1"><div class="rmga-siatka" aria-hidden="true">' + gaSiatka(mO) + '</div><svg class="rmga-linia" viewBox="0 0 1200 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + (obszar ? '<path class="rmga-obszar" d="' + obszar + '"/>' : "") + (linia ? '<path class="rmga-kreska" d="' + linia + '" vector-effect="non-scaling-stroke"/>' : "") + ogon + "</svg>" + etykO + "</div>" + panelT + '<div class="rmga-os" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))" aria-hidden="true">' + M.map(function(m, i) {
      return "<span" + (i === n - 1 ? ' class="rmga-biez"' : "") + ">" + MIES_SKR[miesiacIdx(m.miesiac)] + "</span>";
    }).join("") + '</div><div class="rmga-kolumny" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))" aria-hidden="true">' + kol + "</div></div>" + gaTabela(["Miesiąc", "Odwiedziny"].concat(maTel ? ["Telefony", "Telefony na 100 odwiedzin"] : []), M.map(function(m, i) {
      var w = [esc(nazwy[i]), gaWart(odw[i])];
      return maTel && w.push(gaWart(tel[i]), jest(odw[i]) && jest(tel[i]) && odw[i] ? d1(100 * tel[i] / odw[i]) : "brak danych"), w;
    })) + "</div>";
  }
  function hStronaZrodla(D, por, kiedy) {
    var L = (D.zrodla || []).filter(function(z) {
      return z.odwiedziny > 0 || z.poprzednio > 0;
    });
    L.sort(function(a, b) {
      return (a.klucz === "pozostale") - (b.klucz === "pozostale") || b.odwiedziny - a.odwiedziny;
    });
    var max = Math.max.apply(null, [1].concat(L.map(function(z) {
      return z.odwiedziny;
    }))), w = L.map(function(z) {
      var nazwa = GA_ZRODLA[z.klucz] || esc(z.klucz);
      z.klucz === "inne_strony" && z.najczesciej && (nazwa += ", np. " + esc(z.najczesciej));
      var zmTxt = "";
      if (por && jest(z.poprzednio)) {
        var k = gaKierunek(z.odwiedziny, z.poprzednio);
        zmTxt = k === "rowno" ? "podobnie jak " + por.kiedy : (k === "gora" ? "+" : "−") + f(Math.abs(z.odwiedziny - z.poprzednio)) + " " + por.wobec;
      }
      return '<li class="rmga-wiersz" data-zrodlo="' + esc(z.klucz) + '"><span class="rmga-nazwa">' + nazwa + (zmTxt ? '<span class="rmv3-sub">' + esc(zmTxt) + "</span>" : "") + '</span><span class="rmga-tor" aria-hidden="true"><i style="width:' + gaPct(z.odwiedziny, max) + '"></i></span><span class="rmga-wart num">' + f(z.odwiedziny) + '<span class="rmv3-sub">' + (proc(z.odwiedziny, D.odwiedziny) || "0%") + "</span></span></li>";
    }).join("");
    return '<div class="rmga-sekcja"><h3 class="rmga-h3">Skąd przychodzą odwiedzający</h3><p class="rmv3-sub">Odwiedziny ' + esc(kiedy) + "." + (por ? " Zmianę " + esc(por.wobec) + " podajemy, gdy jest większa niż zwykłe wahanie." : "") + "</p>" + (w ? '<ul class="rmga-paski">' + w + "</ul>" : '<p class="rmv3-sub">Brak odwiedzin w tym okresie.</p>') + "</div>";
  }
  function hStronaPodstrony(D, kiedy) {
    var L = gaBezDopisku(D.podstrony || []), max = Math.max.apply(null, [1].concat(L.map(function(s) {
      return s.odslony;
    }))), w = L.map(function(s) {
      return '<li class="rmga-wiersz"><span class="rmga-nazwa">' + esc(s.tytul || s.sciezka) + (s.tytul ? '<span class="rmv3-sub rmga-adres">' + esc(s.sciezka) + "</span>" : "") + '</span><span class="rmga-tor" aria-hidden="true"><i style="width:' + gaPct(s.odslony, max) + '"></i></span><span class="rmga-wart num">' + f(s.odslony) + "</span></li>";
    }).join("");
    return '<div class="rmga-sekcja"><h3 class="rmga-h3">Najczęściej oglądane podstrony</h3><p class="rmv3-sub">Odsłony ' + esc(kiedy) + ".</p>" + (w ? '<ul class="rmga-paski">' + w + "</ul>" : '<p class="rmv3-sub">Google Analytics nie podał podstron w tym okresie.</p>') + "</div>";
  }
  function hStronaFbig(odp, d) {
    var D = odp.dane, M = (D.miesiace || []).slice(-6), n = M.length, czolo = gaBezCzola((D.miesiace || []).map(function(m) {
      return m.odwiedziny;
    })).slice(-6), R = M.map(function(m, i) {
      return jest(czolo[i]) ? m.fbig_reklamy : null;
    }), Pp = M.map(function(m, i) {
      return jest(czolo[i]) ? m.fbig_posty : null;
    });
    if (!R.some(function(v) {
      return v > 0;
    }) && !Pp.some(function(v) {
      return v > 0;
    })) return "";
    var rek = 0, pos = 0;
    (D.zrodla || []).forEach(function(z) {
      z.klucz === "fbig_reklamy" && (rek = z.odwiedziny), z.klucz === "fbig_posty" && (pos = z.odwiedziny);
    });
    var razem = rek + pos, tyt = razem ? "Z Facebooka i Instagrama " + odm(razem, "przyszły", "przyszły", "przyszło") + " " + f(razem) + " " + odm(razem, "odwiedziny", "odwiedziny", "odwiedzin") + ", " + (rek >= pos ? proc(rek, razem) + " z reklam" : proc(pos, razem) + " z postów") : "W tym okresie nie było wejść z Facebooka i Instagrama", meta = d.lejek && d.lejek.meta && d.lejek.meta.telefony, sub = "Wejścia na stronę, które Google Analytics przypisał tym serwisom." + (meta ? " Reklamy Mety dały " + esc(gaOkres(odp, d)) + " także " + f(meta) + " " + odm(meta, "telefon", "telefony", "telefonów") + ", są w tabeli kampanii niżej." : ""), max = gaSkala(Math.max.apply(null, M.map(function(m, i) {
      return (R[i] || 0) + (Pp[i] || 0);
    }))), niepelny = gaKoniecNiepelny((odp.okres || {}).do), nazwy = M.map(function(m, i) {
      return gaMiesNazwa(m.miesiac) + (i === n - 1 && niepelny ? " (do " + dataPl((odp.okres || {}).do) + ")" : "");
    }), kol = M.map(function(m, i) {
      var s = jest(R[i]) ? R[i] + Pp[i] : null;
      return '<div class="rmga-kol' + (i >= n / 2 ? " rmga-prawy" : "") + '"><div class="rmga-stos-sl" aria-hidden="true">' + (jest(s) ? '<i class="rmga-seg-r" style="height:' + gaPct(R[i], max) + '"></i><i class="rmga-seg-p" style="height:' + gaPct(Pp[i], max) + '"></i><b class="num">' + f(s) + "</b>" : '<b class="rmga-brak-kol">brak</b>') + '</div><div class="rmga-dymek"><b>' + esc(nazwy[i]) + "</b><span><em>Z reklam</em> " + gaWart(R[i]) + "</span><span><em>Z postów</em> " + gaWart(Pp[i]) + "</span><span><em>Razem</em> " + gaWart(s) + "</span></div></div>";
    }).join("");
    return '<section class="rmv3-karta" aria-labelledby="rmga-sm-tyt" data-sekcja="fbig">' + gaGlowa("Facebook i Instagram", "rmga-sm-tyt", tyt, sub) + '<div class="rmga-leg" aria-hidden="true"><span><i class="rmga-sw rmga-sw-k1"></i>Z reklam</span><span><i class="rmga-sw rmga-sw-k2"></i>Z postów</span></div><div class="rmga-stos"><div class="rmga-siatka" aria-hidden="true">' + gaSiatka(max) + '</div><div class="rmga-stos-kol" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))">' + kol + '</div><div class="rmga-os rmga-os6" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))" aria-hidden="true">' + M.map(function(m, i) {
      return "<span" + (i === n - 1 ? ' class="rmga-biez"' : "") + ">" + MIES_SKR[miesiacIdx(m.miesiac)] + "</span>";
    }).join("") + "</div></div>" + gaTabela(["Miesiąc", "Z reklam", "Z postów", "Razem"], M.map(function(m, i) {
      return [esc(nazwy[i]), gaWart(R[i]), gaWart(Pp[i]), gaWart(jest(R[i]) ? R[i] + Pp[i] : null)];
    })) + "</section>";
  }
  var DANE = { "2026-08": { stan: "dane", property_id: "398765432", okres: { od: "2026-08-01", do: "2026-08-31", niepelny: !1, miesiac: "2026-08", dzis: "2026-09-05" }, poprzedni: { od: "2026-07-01", do: "2026-07-31", miesiac: "2026-07", czesciowy: !1 }, dane: { odwiedziny: 3780, osoby: 2820, nowe_osoby: 2200, poprzednie: { odwiedziny: 3150, osoby: 2360, nowe_osoby: 1850 }, zrodla: [{ klucz: "google_wyszukiwanie", odwiedziny: 1580, poprzednio: 1360 }, { klucz: "google_reklamy", odwiedziny: 790, poprzednio: 700 }, { klucz: "fbig_reklamy", odwiedziny: 690, poprzednio: 580 }, { klucz: "bezposrednio", odwiedziny: 450, poprzednio: 260 }, { klucz: "inne_strony", odwiedziny: 160, poprzednio: 120, najczesciej: "znanylekarz.pl" }, { klucz: "fbig_posty", odwiedziny: 70, poprzednio: 80 }, { klucz: "pozostale", odwiedziny: 40, poprzednio: 50 }], podstrony: [{ sciezka: "/", tytul: "Gabinet stomatologiczny | Klinika Przykładowa", odslony: 2190 }, { sciezka: "/implanty", tytul: "Implanty zębów | Klinika Przykładowa", odslony: 1010 }, { sciezka: "/cennik", tytul: "Cennik | Klinika Przykładowa", odslony: 800 }, { sciezka: "/ortodoncja/nakladki", tytul: "Nakładki ortodontyczne | Klinika Przykładowa", odslony: 470 }, { sciezka: "/kontakt", tytul: "Kontakt | Klinika Przykładowa", odslony: 450 }], miesiace: [{ miesiac: "2025-09", odwiedziny: 2940, fbig_reklamy: 380, fbig_posty: 150, telefony: 201 }, { miesiac: "2025-10", odwiedziny: 3050, fbig_reklamy: 420, fbig_posty: 140, telefony: 205 }, { miesiac: "2025-11", odwiedziny: 2980, fbig_reklamy: 410, fbig_posty: 120, telefony: 198 }, { miesiac: "2025-12", odwiedziny: 2610, fbig_reklamy: 300, fbig_posty: 110, telefony: 176 }, { miesiac: "2026-01", odwiedziny: 3340, fbig_reklamy: 520, fbig_posty: 150, telefony: 214 }, { miesiac: "2026-02", odwiedziny: 3220, fbig_reklamy: 500, fbig_posty: 120, telefony: 209 }, { miesiac: "2026-03", odwiedziny: 3560, fbig_reklamy: 560, fbig_posty: 130, telefony: 231 }, { miesiac: "2026-04", odwiedziny: 3480, fbig_reklamy: 540, fbig_posty: 110, telefony: 222 }, { miesiac: "2026-05", odwiedziny: 3690, fbig_reklamy: 600, fbig_posty: 120, telefony: 236 }, { miesiac: "2026-06", odwiedziny: 3310, fbig_reklamy: 560, fbig_posty: 90, telefony: 219 }, { miesiac: "2026-07", odwiedziny: 3150, fbig_reklamy: 580, fbig_posty: 80, telefony: 212 }, { miesiac: "2026-08", odwiedziny: 3780, fbig_reklamy: 690, fbig_posty: 70, telefony: 227 }], telefony: 227, telefony_poprzednio: 212 }, pobrane_at: 17882361e5 }, "2026-09": { stan: "dane", property_id: "398765432", okres: { od: "2026-09-01", do: "2026-09-30", niepelny: !1, miesiac: "2026-09", dzis: "2026-10-05" }, poprzedni: { od: "2026-08-01", do: "2026-08-31", miesiac: "2026-08", czesciowy: !1 }, dane: { odwiedziny: 4120, osoby: 3050, nowe_osoby: 2380, poprzednie: { odwiedziny: 3780, osoby: 2820, nowe_osoby: 2200 }, zrodla: [{ klucz: "google_wyszukiwanie", odwiedziny: 1640, poprzednio: 1580 }, { klucz: "google_reklamy", odwiedziny: 860, poprzednio: 790 }, { klucz: "fbig_reklamy", odwiedziny: 760, poprzednio: 690 }, { klucz: "bezposrednio", odwiedziny: 470, poprzednio: 450 }, { klucz: "inne_strony", odwiedziny: 180, poprzednio: 160, najczesciej: "znanylekarz.pl" }, { klucz: "fbig_posty", odwiedziny: 130, poprzednio: 70 }, { klucz: "pozostale", odwiedziny: 80, poprzednio: 40 }], podstrony: [{ sciezka: "/", tytul: "Gabinet stomatologiczny | Klinika Przykładowa", odslony: 2380 }, { sciezka: "/implanty", tytul: "Implanty zębów | Klinika Przykładowa", odslony: 1120 }, { sciezka: "/cennik", tytul: "Cennik | Klinika Przykładowa", odslony: 860 }, { sciezka: "/ortodoncja/nakladki", tytul: "Nakładki ortodontyczne | Klinika Przykładowa", odslony: 540 }, { sciezka: "/kontakt", tytul: "Kontakt | Klinika Przykładowa", odslony: 470 }], miesiace: [{ miesiac: "2025-10", odwiedziny: 3050, fbig_reklamy: 420, fbig_posty: 140, telefony: 205 }, { miesiac: "2025-11", odwiedziny: 2980, fbig_reklamy: 410, fbig_posty: 120, telefony: 198 }, { miesiac: "2025-12", odwiedziny: 2610, fbig_reklamy: 300, fbig_posty: 110, telefony: 176 }, { miesiac: "2026-01", odwiedziny: 3340, fbig_reklamy: 520, fbig_posty: 150, telefony: 214 }, { miesiac: "2026-02", odwiedziny: 3220, fbig_reklamy: 500, fbig_posty: 120, telefony: 209 }, { miesiac: "2026-03", odwiedziny: 3560, fbig_reklamy: 560, fbig_posty: 130, telefony: 231 }, { miesiac: "2026-04", odwiedziny: 3480, fbig_reklamy: 540, fbig_posty: 110, telefony: 222 }, { miesiac: "2026-05", odwiedziny: 3690, fbig_reklamy: 600, fbig_posty: 120, telefony: 236 }, { miesiac: "2026-06", odwiedziny: 3310, fbig_reklamy: 560, fbig_posty: 90, telefony: 219 }, { miesiac: "2026-07", odwiedziny: 3150, fbig_reklamy: 580, fbig_posty: 80, telefony: 212 }, { miesiac: "2026-08", odwiedziny: 3780, fbig_reklamy: 690, fbig_posty: 70, telefony: 227 }, { miesiac: "2026-09", odwiedziny: 4120, fbig_reklamy: 760, fbig_posty: 130, telefony: 247 }], telefony: 247, telefony_poprzednio: 227 }, pobrane_at: 17908281e5 } };
  function telefonyMety(m) {
    var R = window.__raport, s = 0;
    return R.KAMP.forEach(function(k) {
      k.plat === "meta" && (s += R.MIES[m].k[k.id].T);
    }), s;
  }
  function wstaw() {
    var R = window.__raport, lejek = document.getElementById("t-lejek");
    if (!(!R || !lejek || document.getElementById("rmga-tyt"))) {
      var m = R.st.m, odp = DANE[m];
      if (odp) {
        var d = { miesiac: m, tryb_okresu: "miesiac", lejek: { meta: { telefony: telefonyMety(m) } } }, ga = hStronaGa(odp, d).replace(/<\/section>$/, '<p class="komunikat" id="kom-ga" role="status"></p></section>');
        lejek.closest("section").insertAdjacentHTML("afterend", '<div class="rmv3 rmga-miejsce" data-sekcja="strona">' + ga + hStronaFbig(odp, d) + "</div>");
      }
    }
  }
  function przerysuj() {
    var m = document.querySelector(".rmga-miejsce");
    m && m.remove(), wstaw();
  }
  document.addEventListener("click", function(e) {
    var b = e.target.closest && e.target.closest('[data-akcja="ga-zmien"]');
    if (b) {
      GA.zmien = !GA.zmien, przerysuj();
      var nowy = document.querySelector('[data-akcja="ga-zmien"]');
      nowy && nowy.focus();
    }
  }), document.addEventListener("submit", function(e) {
    e.target.matches('[data-akcja="ga-zapisz"]') && (e.preventDefault(), document.getElementById("kom-ga").textContent = "W aplikacji numer zostanie zapisany, a raport pobierze dane z tej usługi Google Analytics.");
  });
  var tresc = document.getElementById("tresc");
  tresc && new MutationObserver(wstaw).observe(tresc, { childList: !0 }), wstaw();
})();
