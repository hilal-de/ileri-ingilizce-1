// İçerik yardımcıları: dersler bu kısa fonksiyonlarla yazılır.
window.COURSE = { units: [] };
window.H = (function () {
  const alts = a => Array.isArray(a) ? a : String(a).split('|');
  return {
    // Konu anlatımı
    R: (h, html, ex, o) => Object.assign({ t: 'read', h, html, ex }, o || {}),
    // Yeni kelimeler (dersin tüm kelimeleri ya da seçilenler)
    WD: w => ({ t: 'words', w }),
    // Çoktan seçmeli: ilk seçenek doğrudur (ekranda karıştırılır)
    MC: (q, o, why, x) => Object.assign({ t: 'mc', q, o, a: 0, why }, x || {}),
    // Dinle ve seç: ilk seçenek doğrudur
    LI: (say, o, q, why) => ({ t: 'listen', say, o, a: 0, q, why, speak: false }),
    // Boşluk doldurma: "___" yerine; cevap alternatifleri | ile
    F: (q, a, hint, tr, why) => ({ t: 'fill', q, a: alts(a), hint, tr, why }),
    // Kelimelerden cümle kurma
    O: (tr, a, why, alt) => ({ t: 'order', tr, a, why, alt }),
    // Eşleştirme
    M: (pairs, q) => ({ t: 'match', pairs, q }),
    // Türkçeden İngilizceye yazma (klasik sınav tipi)
    W: (q, a, hint, why) => ({ t: 'write', q, a: alts(a), hint, why }),
    unit: u => { window.COURSE.units.push(u); return u; }
  };
})();
