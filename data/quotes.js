// Ders sırasında açılan edebi notlar: şiirler, sözler, iltifatlar.
// k: start (derse başlarken) · end (ders/tekrar bitince) · unit (ünite bitince)
// {ad} → partnerName (boşsa "sevgilim"), {from} → fromName
window.QUOTES = [
  // —— Başlangıç (derse girerken) ——
  { id: 's1', k: 'start', tr: 'Seni bir yaz gününe mi benzeteyim?\nSen ondan daha güzel, daha ılımansın.', en: 'Shall I compare thee to a summer’s day? Thou art more lovely and more temperate.', by: 'William Shakespeare, Sone 18' },
  { id: 's2', k: 'start', tr: 'İlim ilim bilmektir,\nilim kendin bilmektir.', by: 'Yunus Emre' },
  { id: 's3', k: 'start', tr: 'Bugün de oturdun, açtın kitabını.\nBil ki bu küçük çaba, senin ne kadar güçlü olduğunun en güzel kanıtı.', by: '{from}' },
  { id: 's4', k: 'start', tr: 'Bir lisan, bir insan.\nİki lisan, iki insan.', by: 'Türk atasözü' },
  { id: 's5', k: 'start', tr: '“Umut” tüyleri olan bir şeydir,\nruhun dalına konar.', en: '“Hope” is the thing with feathers — that perches in the soul.', by: 'Emily Dickinson' },
  { id: 's6', k: 'start', tr: 'Dilimin sınırları, dünyamın sınırlarıdır.', en: 'The limits of my language mean the limits of my world.', by: 'Ludwig Wittgenstein' },
  { id: 's7', k: 'start', tr: 'Gelin tanış olalım,\nişi kolay kılalım.', by: 'Yunus Emre' },
  { id: 's8', k: 'start', tr: 'Bu uygulamadaki her kelimeyi senin için seçtim.\nHer birinde biraz ben, biraz sen varız.', by: '{from}' },
  { id: 's9', k: 'start', tr: 'Sonsuzluk, şimdilerden oluşur.', en: 'Forever is composed of nows.', by: 'Emily Dickinson' },
  { id: 's10', k: 'start', tr: 'Bir dil seni ömür boyu bir koridorda tutar.\nİki dil, yol boyunca her kapıyı açar.', en: 'One language sets you in a corridor for life. Two languages open every door along the way.', by: 'Frank Smith' },
  { id: 's11', k: 'start', tr: 'Yaşamak bir ağaç gibi tek ve hür\nve bir orman gibi kardeşçesine.', by: 'Nazım Hikmet' },
  { id: 's12', k: 'start', tr: 'Bugün yalnızca küçük bir adım at, {ad}.\nGerisini zaman ve tekrar halleder; ben de hep yanındayım.', by: '{from}' },
  { id: 's13', k: 'start', tr: 'Kalbinde çözülmemiş ne varsa ona karşı sabırlı ol.', en: 'Be patient toward all that is unsolved in your heart.', by: 'Rainer Maria Rilke' },
  { id: 's14', k: 'start', tr: 'Güzel bir şey, sonsuza dek bir sevinçtir.', en: 'A thing of beauty is a joy for ever.', by: 'John Keats' },
  { id: 's15', k: 'start', tr: 'En güzel deniz:\nhenüz gidilmemiş olanıdır.', by: 'Nazım Hikmet' },
  { id: 's16', k: 'start', tr: 'Ben ne bir kuşum, ne de bir ağ beni tutsak edebilir.', en: 'I am no bird; and no net ensnares me.', by: 'Charlotte Brontë, Jane Eyre' },

  // —— Ders / tekrar bitince ——
  { id: 'e1', k: 'end', tr: 'Cömertliğim deniz kadar sınırsız,\naşkım o kadar derin; sana ne kadar çok verirsem\no kadar çoğalıyor, çünkü ikisi de sonsuz.', en: 'My bounty is as boundless as the sea, my love as deep; the more I give to thee, the more I have, for both are infinite.', by: 'William Shakespeare, Romeo ve Juliet' },
  { id: 'e2', k: 'end', tr: 'Bir ders daha bitti.\nSen çalışırken ben seninle gurur duyuyorum, {ad}.', by: '{from}' },
  { id: 'e3', k: 'end', tr: 'Sevelim sevilelim,\nbu dünya kimseye kalmaz.', by: 'Yunus Emre' },
  { id: 'e4', k: 'end', tr: 'Seni nasıl mı seviyorum? Bırak sayayım yollarını.', en: 'How do I love thee? Let me count the ways.', by: 'Elizabeth Barrett Browning, Sone 43' },
  { id: 'e5', k: 'end', tr: 'Yıldızların ateş olduğundan şüphe et,\nGüneş’in döndüğünden şüphe et,\ngerçeğin yalan olduğundan şüphe et,\nama sevdiğimden asla şüphe etme.', en: 'Doubt thou the stars are fire; doubt that the sun doth move; doubt truth to be a liar; but never doubt I love.', by: 'William Shakespeare, Hamlet' },
  { id: 'e6', k: 'end', tr: 'Bugün öğrendiğin her kelime,\nyarın birine “merhaba” diyeceğin bir kapı.', by: '{from}' },
  { id: 'e7', k: 'end', tr: 'Ruhumu delip geçiyorsun.\nYarı ıstırap, yarı umudum.', en: 'You pierce my soul. I am half agony, half hope.', by: 'Jane Austen, İkna' },
  { id: 'e8', k: 'end', tr: 'Seni düşünmek güzel şey, ümitli şey.', by: 'Nazım Hikmet' },
  { id: 'e9', k: 'end', tr: 'Aşkım kırmızı, kırmızı bir gül gibi,\nhaziranda yeni açmış.', en: 'O my Luve is like a red, red rose, that’s newly sprung in June.', by: 'Robert Burns' },
  { id: 'e10', k: 'end', tr: 'Yorulduysan bir nefes al.\nBil ki zorlandığın her an, beynin yeni bir yol açıyor.\nVe ben o yolun sonunda seni bekliyorum.', by: '{from}' },
  { id: 'e11', k: 'end', tr: 'Ben sana mecburum, bilemezsin.', by: 'Attilâ İlhan' },
  { id: 'e12', k: 'end', tr: 'Güneşi özlediğin için ağlarsan,\nyıldızları da kaçırırsın.', en: 'If you shed tears when you miss the sun, you also miss the stars.', by: 'Rabindranath Tagore' },
  { id: 'e13', k: 'end', tr: 'Aşk değişince değişen aşk, aşk değildir.', en: 'Love is not love which alters when it alteration finds.', by: 'William Shakespeare, Sone 116' },
  { id: 'e14', k: 'end', tr: 'Ben gelmedim dava için,\nbenim işim sevgi için.', by: 'Yunus Emre' },
  { id: 'e15', k: 'end', tr: 'Kelimeler sana yeni,\nama inatçılığın hiç yeni değil.\nO inada bayılıyorum.', by: '{from}' },
  { id: 'e16', k: 'end', tr: 'Ne kadar sevdiğimi ve hayran olduğumu\nsöylememe izin vermelisiniz.', en: 'You must allow me to tell you how ardently I admire and love you.', by: 'Jane Austen, Aşk ve Gurur' },
  { id: 'e17', k: 'end', tr: 'Aşk derdiyle hoşem, el çek ilacımdan tabib.', by: 'Fuzûlî' },
  { id: 'e18', k: 'end', tr: 'Bu gece yorgunsan, kitabı kapat ve gülümse.\nBugün dünden daha çok biliyorsun.\nBu kadar basit, bu kadar güzel.', by: '{from}' },
  { id: 'e19', k: 'end', tr: 'Bir insanı sevmekle başlar her şey.', by: 'Sait Faik Abasıyanık' },
  { id: 'e20', k: 'end', tr: 'Sen esirliğim ve hürriyetimsin.', by: 'Nazım Hikmet' },
  { id: 'e21', k: 'end', tr: 'Bir gün bir yabancı sana yol soracak\nve sen ona İngilizce, gülümseyerek cevap vereceksin.\nO gün bu akşamı hatırla.', by: '{from}' },
  { id: 'e22', k: 'end', tr: 'Yalnızlık paylaşılmaz;\npaylaşılsa yalnızlık olmaz.', by: 'Özdemir Asaf' },

  { id: 'e23', k: 'end', tr: 'Ezel, ezelden beri bilinen bir şey var:\nemek veren kazanır. Sen de kazanıyorsun.', by: '{from}' },
  { id: 's17', k: 'start', tr: 'Adın “ezel”; başlangıcı olmayan zaman demek.\nBenim için sen de öylesin: hep vardın, hep olacaksın.\nHadi, bugünkü dersimize.', by: '{from}' },
  { id: 'e24', k: 'end', tr: 'Sevgili Ezel’im,\nöğrendiğin her kelime seni dünyaya bir adım daha yaklaştırıyor.\nVe ben hep yanında yürüyorum.', en: 'My dearest Ezel, every word you learn is a little step closer to the world. And I’m walking beside you.', by: '{from}' },

  // —— Ünite bitince ——
  { id: 'u1', k: 'unit', tr: 'Kış gelirse, bahar çok mu uzaktadır?', en: 'If Winter comes, can Spring be far behind?', by: 'Percy Bysshe Shelley' },
  { id: 'u2', k: 'unit', tr: 'Koca bir üniteyi bitirdin, Ezel.\nBen sadece bu uygulamayı hazırlattım; asıl emeği sen veriyorsun.\nTeşekkür ederim.', by: '{from}' },
  { id: 'u3', k: 'unit', tr: 'Dinle, bu ney nasıl şikâyet ediyor,\nayrılıklardan nasıl hikâyeler anlatıyor.', by: 'Mevlânâ, Mesnevî' },
  { id: 'u4', k: 'unit', tr: 'Bir ünite daha!\nAdımların küçük gibi görünüyor ama dönüp bak:\nne kadar uzun bir yol yürüdün.', by: '{from}' },
  { id: 'u5', k: 'unit', tr: 'Sevginin sınırı yok;\nöğrenmenin de. İkisini birden seçtiğin için seni seviyorum.', by: '{from}' },
  { id: 'u6', k: 'unit', tr: 'Ruhlarımız neden yapılmışsa,\nseninki ve benimki aynı şeyden yapılmış.', en: 'Whatever our souls are made of, yours and mine are the same.', by: 'Emily Brontë’den uyarlama' }
];
