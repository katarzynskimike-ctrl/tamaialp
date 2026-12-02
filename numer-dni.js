/* We wtorki i czwartki (czas polski) strona nie pokazuje numeru telefonu.
   Miejsca z numerem mają atrybut data-numer. Każdy błąd = numer zostaje widoczny.
   Plik ładowany w <head> bez defer, żeby numer nie mignął przed ukryciem.
   shortcut: dzień liczony raz, przy wejściu na stronę; gdy ma się zmieniać w karcie otwartej przez północ, dodać timer. */
(function () {
  try {
    var dzien = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Warsaw', weekday: 'short' }).format(new Date());
    if (dzien !== 'Tue' && dzien !== 'Thu') return;
    var styl = document.createElement('style');
    styl.textContent = '[data-numer]{display:none!important}';
    document.head.appendChild(styl);
  } catch (e) {}
})();
