// Ünite 4 — Seyahat İngilizcesi (kitap: Flight reservations, Changes and cancellations, Rail enquiries, Travel requirements, Tourist information)
(function () {
  const { R, WD, MC, LI, F, O, M, W, unit } = H;
  unit({
    id: 'u4', num: 'IV', title: 'Seyahat ve Rezervasyon', tr: 'Uçuş, değişiklik-iptal, tren, zorunluluk (must/have to), tavsiye (should)', icon: '✈️',
    open: [
      { q: 'Write a dialogue between a travel agent and a customer who wants to book a flight to London.', tr: 'Londra’ya uçuş ayırtmak isteyen müşteri ile acente çalışanı arasında diyalog yaz.', model: 'Agent: Good morning. Can I help you? Customer: Yes, I’d like to book a flight to London. Agent: When would you like to fly? Customer: On Friday, the 12th of May. Agent: Single or return? Customer: Return, please. I’d like to come back on Sunday. Agent: There is a flight at 9.15. Would you like a window seat? Customer: Yes, please.', tips: 'Can I help you? / I’d like to book… / When would you like to fly? / Single or return?' },
      { q: 'Write a short email to a hotel to change your booking dates.', tr: 'Otel rezervasyonunun tarihini değiştirmek için kısa bir e-posta yaz.', model: 'Dear Sir or Madam, I have a reservation for a double room from 3rd to 5th June. Could I change it to 10th–12th June, please? My booking number is 4521. Thank you. Yours faithfully, Elif Kaya', tips: 'Dear Sir or Madam / I have a reservation for… / Could I change… / Yours faithfully' },
      { q: 'A tourist is visiting your city for one day. Give advice with “should” and “could”.', tr: 'Şehrine bir günlüğüne gelen turiste should/could ile tavsiye ver.', model: 'You should visit Balıklıgöl in the morning. You should try çiğ köfte and Urfa kebab. You could go to Göbeklitepe in the afternoon. You shouldn’t miss the bazaar in the evening.', tips: 'should + fiil (güçlü tavsiye), could + fiil (seçenek)' }
    ],
    lessons: [
      {
        id: 'u4l1', icon: '🛫', title: 'Booking a Flight', sub: 'Uçuş rezervasyonu diyaloğu (Flight reservations)', scene: 'globe',
        vocab: [['flight', 'uçuş', 'flayt', '✈️'], ['book', 'rezervasyon yapmak, ayırtmak', 'buk', '📖', 'I’d like to book a flight.'], ['single (ticket)', 'tek yön (bilet)', 'singıl', '➡️'], ['return (ticket)', 'gidiş-dönüş (bilet)', 'ritörn', '🔁'], ['departure', 'kalkış', 'dipaarçır', '🛫'], ['arrival', 'varış', 'ırayvıl', '🛬'], ['non-stop', 'aktarmasız', 'non-stop', '⏩'], ['stopover', 'ara durak, aktarma', 'stopouvır', '⏸'], ['check-in', 'giriş işlemi', 'çek-in', '🧾'], ['available', 'müsait, mevcut', 'ıveylıbıl', '✅', 'Is there a seat available?'], ['fare', 'bilet ücreti', 'feır', '💷'], ['passenger', 'yolcu', 'pesincır', '🧍'], ['seat', 'koltuk', 'siit', '💺'], ['brochure', 'broşür', 'brouşır', '📄']],
        sent: [['I’d like to book a flight to London.', 'Londra’ya bir uçuş ayırtmak istiyorum.'], ['When would you like to travel?', 'Ne zaman seyahat etmek istersiniz?'], ['Single or return?', 'Tek yön mü, gidiş-dönüş mü?'], ['Check-in time is two hours before departure.', 'Check-in kalkıştan iki saat öncedir.'], ['Have a good flight!', 'İyi uçuşlar!']],
        summary: '<p>Acente: <b>Can I help you? / When would you like to fly? / Single or return? / Would you like a window seat?</b> Müşteri: <b>I’d like to book… / Is there a non-stop flight? / How much is the fare?</b></p>',
        steps: [
          R('Bir acentede', `<p>Kitabın 2. ünitesi <i>Flight reservations</i>. Bir müşteri Barselona’dan Roma’ya uçmak istiyor. Diyaloğu dinle ve sesli oku:</p>`, [['Agent: Good morning. Can I help you?', 'Günaydın. Yardımcı olabilir miyim?'], ['Client: Yes, I’d like to book a flight to Rome.', 'Evet, Roma’ya bir uçuş ayırtmak istiyorum.'], ['Agent: When would you like to fly?', 'Ne zaman uçmak istersiniz?'], ['Client: Next Monday, in the morning.', 'Gelecek pazartesi, sabah.'], ['Agent: Single or return?', 'Tek yön mü, gidiş-dönüş mü?'], ['Client: Return, please.', 'Gidiş-dönüş lütfen.'], ['Agent: There is a flight at 9.15. Check-in is at 7.15.', '9.15’te uçuş var. Check-in 7.15’te.'], ['Client: That’s fine. Here is my credit card.', 'Tamam. İşte kredi kartım.']], { scene: 'globe', cap: 'Dünya ve uçak — çevir' }),
          WD(),
          MC('“Gidiş-dönüş bilet” hangisi?', ['a return ticket', 'a single ticket', 'a stopover ticket']),
          MC('“non-stop flight” ne demek?', ['aktarmasız uçuş', 'iptal edilen uçuş', 'gece uçuşu']),
          LI('Would you like a window seat?', ['Cam kenarı koltuk ister misiniz?', 'Pencereyi açar mısınız?', 'Koltuğunuz nerede?']),
          M([['departure', 'kalkış'], ['arrival', 'varış'], ['passenger', 'yolcu'], ['fare', 'bilet ücreti'], ['seat', 'koltuk']]),
          F('I’d like to ___ a flight to Paris.', 'book', '', 'Paris’e bir uçuş ayırtmak istiyorum.'),
          F('___ would you like to fly? — On Friday.', 'When'),
          F('Is there a seat ___ on Monday?', 'available|free', '', 'Pazartesi boş koltuk var mı?'),
          O('Ne zaman uçmak istersiniz?', 'When would you like to fly?'),
          O('İyi uçuşlar!', 'Have a good flight!'),
          W('Londra’ya bir uçuş ayırtmak istiyorum.', 'I would like to book a flight to London.|I’d like to book a flight to London.'),
          W('Tek yön mü, gidiş-dönüş mü?', 'Single or return?|Is it single or return?|Would you like a single or a return?'),
          W('Aktarmasız uçuş var mı?', 'Is there a non-stop flight?|Are there any non-stop flights?')
        ]
      },
      {
        id: 'u4l2', icon: '🔄', title: 'Changes & Cancellations', sub: 'Değişiklik ve iptal (Changes and cancellations)',
        vocab: [['change', 'değiştirmek', 'çeync', '🔄'], ['cancel', 'iptal etmek', 'kensıl', '❌'], ['cancellation', 'iptal', 'kensıleyşın', '🚫'], ['charge', 'ücret; ücret almak', 'çaarc', '💷', 'There will be a charge of £15.'], ['alteration', 'değişiklik', 'oltıreyşın', '✏️'], ['confirm', 'onaylamak', 'kınförm', '✔️'], ['deposit', 'kapora, depozito', 'dipozit', '💰'], ['destination', 'varış yeri', 'destineyşın', '🎯'], ['instead', 'yerine', 'insted', '↔️'], ['refund', 'para iadesi', 'riifand', '💸'], ['delay', 'gecikme', 'diley', '⏳'], ['manager', 'müdür', 'menicır', '👔']],
        sent: [['Could I change my ticket, please?', 'Biletimi değiştirebilir miyim lütfen?'], ['Would you like me to change the date?', 'Tarihi değiştirmemi ister misiniz?'], ['There will be a charge of £15 per booking.', 'Rezervasyon başına 15 sterlin ücret olacak.'], ['I’m afraid I have to cancel my booking.', 'Korkarım rezervasyonumu iptal etmem gerekiyor.']],
        summary: '<p>Müşteri: <b>Could I change…? / I’d like to cancel… / I’m afraid I have to…</b> Personel: <b>Would you like me to…? / There will be a charge of… / I’ll check what I can do.</b> Resmî mektup: <b>Dear Sir or Madam, … Yours faithfully</b>.</p>',
        steps: [
          R('Telefonda değişiklik', `<p>Kitapta Mr Woods biletini değiştirmek için acenteyi arar. Benzer bir diyalog:</p>`, [['Mr Woods: Could I alter my ticket, please?', 'Biletimde değişiklik yapabilir miyim lütfen?'], ['Agent: Certainly. What is the flight number?', 'Tabii. Uçuş numarası nedir?'], ['Mr Woods: BA 539 to New York.', 'New York’a BA 539.'], ['Agent: When would you like to change it to?', 'Ne zamana değiştirmek istersiniz?'], ['Mr Woods: I want to leave on the 12th or 13th of May.', '12 ya da 13 Mayıs’ta gitmek istiyorum.'], ['Agent: OK. I’ll see what I can do. There will be a charge of £15.', 'Tamam. Ne yapabileceğime bakacağım. 15 sterlin ücret olacak.']]),
          WD(),
          R('Kibar kalıplar', `<table class="t"><tr><th>Kim?</th><th>Kalıp</th><th>Anlam</th></tr><tr><td>Müşteri</td><td>I’m afraid I have to cancel…</td><td>Korkarım … iptal etmem gerek</td></tr><tr><td>Müşteri</td><td>Could I change … to …?</td><td>…yı …ya değiştirebilir miyim?</td></tr><tr><td>Personel</td><td>Would you like me to …?</td><td>…mamı ister misiniz?</td></tr><tr><td>Personel</td><td>There will be a charge of …</td><td>… ücret olacak</td></tr><tr><td>Personel</td><td>I’ll check what I can do.</td><td>Ne yapabileceğime bakarım.</td></tr></table><div class="tip"><b>I’m afraid</b> burada “korkuyorum” değil, kibarca kötü haber verme: “maalesef”.</div>`),
          MC('“I’m afraid the flight is full.” ne demek?', ['Maalesef uçuş dolu.', 'Uçuştan korkuyorum.', 'Uçuş boş.']),
          MC('Personel teklif ediyor: “Tarihi değiştirmemi ister misiniz?”', ['Would you like me to change the date?', 'Do you change the date?', 'Can you change me the date?']),
          M([['cancel', 'iptal etmek'], ['confirm', 'onaylamak'], ['refund', 'para iadesi'], ['delay', 'gecikme'], ['deposit', 'kapora']]),
          F('There will be a ___ of £20 for changes.', 'charge|fee', '', 'Değişiklikler için 20 sterlin ücret olacak.'),
          F('I’m ___ I have to cancel my reservation.', 'afraid', '', 'Maalesef rezervasyonumu iptal etmem gerekiyor.'),
          F('Could I ___ my booking to Friday?', 'change|move', '', 'Rezervasyonumu cumaya alabilir miyim?'),
          R('Resmî e-posta / mektup', `<div class="rule">Dear Sir or Madam, (isim bilinmiyorsa) → <b>Yours faithfully,</b><br>Dear Mr Woods, (isim biliniyorsa) → <b>Yours sincerely,</b></div>`, [['Dear Sir or Madam, I would like to cancel my booking for 5th June.', 'Sayın Yetkili, 5 Haziran rezervasyonumu iptal etmek istiyorum.'], ['Could you please confirm the cancellation?', 'İptali onaylayabilir misiniz lütfen?'], ['Yours faithfully, Elif Kaya', 'Saygılarımla, Elif Kaya']]),
          O('Biletimi değiştirebilir miyim lütfen?', 'Could I change my ticket, please?'),
          W('Rezervasyonumu iptal etmek istiyorum.', 'I would like to cancel my booking.|I’d like to cancel my reservation.|I would like to cancel my reservation.|I want to cancel my booking.|I want to cancel my reservation.'),
          W('Değişiklik için 15 sterlin ücret olacak.', 'There will be a charge of £15 for the change.|There will be a charge of 15 pounds for the change.|There will be a charge of £15.|There will be a charge of 15 pounds.'),
          W('Lütfen iptali onaylayabilir misiniz?', 'Could you please confirm the cancellation?|Could you confirm the cancellation, please?|Can you confirm the cancellation, please?')
        ]
      },
      {
        id: 'u4l3', icon: '🚆', title: 'Rail Enquiries', sub: 'Tren bilgisi, tavsiye ve tercih (Rail enquiries, Timetables)',
        vocab: [['train', 'tren', 'treyn', '🚆'], ['platform', 'peron', 'pletform', '🚉'], ['change (trains)', 'aktarma yapmak', 'çeync', '🔀', 'You have to change at Brussels.'], ['leave', 'kalkmak, ayrılmak', 'liiv', '🚶‍♂️'], ['arrive', 'varmak', 'ırayv', '🏁'], ['recommend', 'tavsiye etmek', 'rekımend', '👍'], ['suggest', 'önermek', 'sıcest', '💡'], ['prefer', 'tercih etmek', 'prifır', '⚖️'], ['I’d rather', 'tercihen …', 'ayd raadır', '🙂', 'I’d rather not change.'], ['adult', 'yetişkin', 'edalt', '🧑'], ['ferry', 'feribot', 'feri', '⛴'], ['enquiry', 'bilgi talebi, soru', 'inkuayıri', '❓'], ['sleeper', 'yataklı vagon', 'sliipır', '🛌'], ['aisle', 'koridor (koltuk)', 'ayl', '🚶']],
        sent: [['I’d like some information on rail travel in the UK.', 'İngiltere’de tren yolculuğu hakkında bilgi almak istiyorum.'], ['I recommend you buy a rail pass.', 'Bir tren kartı almanızı tavsiye ederim.'], ['Would you prefer a window or an aisle seat?', 'Cam kenarı mı koridor mu tercih edersiniz?'], ['I’d rather not change trains.', 'Aktarma yapmamayı tercih ederim.']],
        summary: '<p>Tavsiye: <b>I recommend / I suggest (that) you</b> + fiil. Tercih sorma: <b>Would you prefer A or B?</b> Tercih söyleme: <b>I’d prefer…</b> / <b>I’d rather</b> + fiil (yalın): I’d rather travel by train. Olumsuz: I’d rather <b>not</b> change.</p>',
        steps: [
          R('Gar danışmasında', ``, [['Excuse me, what time does the next train to Paris leave?', 'Affedersiniz, Paris’e bir sonraki tren saat kaçta kalkıyor?'], ['The next train leaves at 12.26 from platform 4.', 'Bir sonraki tren 12.26’da 4. perondan kalkıyor.'], ['Do I have to change?', 'Aktarma yapmam gerekiyor mu?'], ['Yes, you have to change at Brussels.', 'Evet, Brüksel’de aktarma yapmanız gerekiyor.'], ['It arrives in Paris at 18.57.', 'Paris’e 18.57’de varıyor.']]),
          WD(),
          R('Tavsiye ve tercih', `<table class="t"><tr><th>Amaç</th><th>Kalıp</th></tr><tr><td>Tavsiye</td><td>I <b>recommend</b> (that) you buy a pass.<br>I <b>suggest</b> (that) you book early.</td></tr><tr><td>Tercih sorma</td><td><b>Would you prefer</b> first class or standard?</td></tr><tr><td>Tercih belirtme</td><td><b>I’d prefer</b> a window seat.<br><b>I’d rather</b> travel at night.</td></tr></table><div class="warn">I’d rather + fiil <u>yalın</u>: <s>I’d rather to travel</s> ✗ → I’d rather <b>travel</b> ✓</div>`),
          MC('Hangisi doğru?', ['I’d rather take the train.', 'I’d rather to take the train.', 'I’d rather taking the train.']),
          MC('“aisle seat” nedir?', ['koridor tarafı koltuk', 'cam kenarı koltuk', 'yataklı koltuk']),
          LI('You have to change at Brussels.', ['Brüksel’de aktarma yapmalısınız.', 'Brüksel’de para bozdurmalısınız.', 'Brüksel’e değişiklik yok.']),
          M([['platform', 'peron'], ['leave', 'kalkmak'], ['arrive', 'varmak'], ['adult', 'yetişkin'], ['prefer', 'tercih etmek']]),
          F('I ___ you buy your tickets online.', 'recommend|suggest', '', 'Biletleri internetten almanızı tavsiye ederim.'),
          F('Would you ___ a window or an aisle seat?', 'prefer|like'),
          F('The train ___ (arrive) in Paris at 18.57.', 'arrives'),
          O('Bir sonraki tren saat kaçta kalkıyor?', 'What time does the next train leave?'),
          W('Aktarma yapmam gerekiyor mu?', 'Do I have to change?|Do I have to change trains?|Do I need to change?'),
          W('Cam kenarını tercih ederim.', 'I would prefer a window seat.|I’d prefer a window seat.|I prefer a window seat.|I’d rather have a window seat.'),
          W('Tren 4. perondan kalkıyor.', 'The train leaves from platform 4.|The train leaves from platform four.|The train departs from platform 4.')
        ]
      },
      {
        id: 'u4l4', icon: '🛂', title: 'Must, Have to, Needn’t', sub: 'Zorunluluk ve gereklilik (Travel requirements)',
        vocab: [['must', '-meli, -malı (zorunlu)', 'mast', '❗'], ['mustn’t', '-memeli (yasak)', 'masınt', '🚫'], ['have to', 'zorunda olmak', 'hev tu', '📌'], ['don’t have to', 'zorunda değil', 'dount hev tu', '🆓'], ['needn’t', 'gerek yok', 'niidınt', '🙆'], ['visa', 'vize', 'viizı', '🛂'], ['vaccination', 'aşı', 'veksineyşın', '💉'], ['insurance', 'sigorta', 'inşuırıns', '🛡'], ['balance', 'kalan ödeme, bakiye', 'belıns', '⚖️', 'The balance is due eight weeks before departure.'], ['licence', 'ehliyet; lisans', 'laysıns', '🪪'], ['valid', 'geçerli', 'velid', '✅'], ['option', 'opsiyon, seçenek', 'opşın', '🔘']],
        sent: [['You must have a valid passport.', 'Geçerli bir pasaportunuz olmalı.'], ['Do I have to pay extra for a single room?', 'Tek kişilik oda için fazladan ödemem gerekiyor mu?'], ['You needn’t confirm straight away.', 'Hemen onaylamanıza gerek yok.'], ['You mustn’t smoke on the plane.', 'Uçakta sigara içmemelisiniz (yasak).']],
        summary: '<p><b>must / have to</b> = zorunlu. <b>mustn’t</b> = yasak! <b>don’t have to / needn’t</b> = gerek yok (istersen yaparsın). Soru: <b>Do I have to…?</b> Hepsinden sonra fiil yalın: You must <b>pay</b>.</p>',
        steps: [
          R('Zorunluluk mu, yasak mı, serbest mi?', `<table class="t"><tr><th>Kalıp</th><th>Anlam</th><th>Örnek</th></tr><tr><td><b>must</b></td><td>zorunlu (kural/kişisel)</td><td>You must have a visa.</td></tr><tr><td><b>have to / has to</b></td><td>zorunlu (dış kural)</td><td>She has to pay a deposit.</td></tr><tr><td><b>mustn’t</b></td><td>YASAK</td><td>You mustn’t smoke here.</td></tr><tr><td><b>don’t have to</b></td><td>zorunlu değil</td><td>You don’t have to tip.</td></tr><tr><td><b>needn’t</b></td><td>gerek yok</td><td>You needn’t confirm today.</td></tr></table><div class="warn">Çok karışır: <b>mustn’t</b> = yapma! / <b>don’t have to</b> = yapmasan da olur.</div>`),
          WD(),
          R('Tatil koşulları', `<p>Kitaptaki <i>Travel requirements</i> ünitesinde acente, müşteriye koşulları anlatır:</p>`, [['You have to pay a deposit of £100 now.', 'Şimdi 100 sterlin kapora ödemeniz gerekiyor.'], ['The balance is due eight weeks before departure.', 'Kalan ödeme kalkıştan sekiz hafta önce yapılmalı.'], ['You needn’t confirm straight away. I can keep an option open.', 'Hemen onaylamanız gerekmiyor. Opsiyon açık tutabilirim.'], ['Do I have to pay extra for a single room?', 'Tek kişilik oda için fazladan ödemem gerekir mi?']]),
          MC('Uçakta sigara içmek YASAK:', ['You mustn’t smoke on the plane.', 'You don’t have to smoke on the plane.', 'You needn’t smoke on the plane.']),
          MC('Bahşiş vermek zorunlu değil:', ['You don’t have to leave a tip.', 'You mustn’t leave a tip.', 'You must leave a tip.']),
          MC('She ___ wear a uniform at work.', ['has to', 'have to', 'must to'], '', { full: 'She has to wear a uniform at work.' }),
          F('You ___ have a valid passport. (zorunlu)', 'must|have to'),
          F('___ I have to pay a deposit?', 'Do'),
          F('Chefs ___ wash their hands before cooking.', 'must|have to', 'zorunlu', 'Aşçılar yemek yapmadan önce ellerini yıkamalı.'),
          F('You ___ touch the hot pan! (yasak)', 'mustn’t|must not|mustnt'),
          M([['must', 'zorunlu'], ['mustn’t', 'yasak'], ['don’t have to', 'zorunlu değil'], ['visa', 'vize'], ['insurance', 'sigorta']]),
          O('Geçerli bir pasaportunuz olmalı.', 'You must have a valid passport.'),
          W('Vize almam gerekiyor mu?', 'Do I have to get a visa?|Do I need a visa?|Do I have to have a visa?|Do I need to get a visa?'),
          W('Hemen ödemenize gerek yok.', 'You needn’t pay now.|You don’t have to pay now.|You needn’t pay straight away.|You don’t have to pay straight away.|You needn’t pay immediately.|You don’t have to pay immediately.'),
          W('Mutfakta koşmamalısın. (yasak)', 'You mustn’t run in the kitchen.|You must not run in the kitchen.')
        ]
      },
      {
        id: 'u4l5', icon: '🏙', title: 'Should & Could', sub: 'Tavsiye vermek (City highlights, Tourist information)',
        vocab: [['should', '-meli (tavsiye)', 'şud', '👉'], ['shouldn’t', '-memeli (tavsiye)', 'şudınt', '🙅'], ['could', '-ebilirsin (seçenek)', 'kud', '💭'], ['visit', 'ziyaret etmek', 'vizit', '🏛'], ['try', 'denemek', 'tray', '🍢'], ['miss', 'kaçırmak', 'mis', '😮'], ['beach', 'plaj', 'biiç', '🏖'], ['bay', 'koy', 'bey', '🌊'], ['nightlife', 'gece hayatı', 'naytlayf', '🌃'], ['market', 'pazar, çarşı', 'maarkıt', '🧺'], ['sightseeing', 'gezip görme', 'saytsiiing', '📸'], ['famous', 'ünlü', 'feymıs', '🌟'], ['full of', 'ile dolu', 'ful ov', '🎆']],
        sent: [['You should try to visit Raffles Hotel.', 'Raffles Otel’i görmeye çalışmalısınız.'], ['You could take a bus tour.', 'Bir otobüs turuna katılabilirsiniz.'], ['Singapore is full of restaurants.', 'Singapur restoranlarla dolu.'], ['You shouldn’t miss the old market.', 'Eski çarşıyı kaçırmamalısınız.']],
        summary: '<p>Tavsiye: <b>You should</b> + fiil (bence yap). <b>You shouldn’t</b> + fiil (bence yapma). Seçenek/öneri: <b>You could</b> + fiil. Soru: <b>What should I see?</b></p>',
        steps: [
          R('Turiste tavsiye', `<div class="rule"><b>should</b> + fiil = tavsiye ederim (yapmalısın)<br><b>could</b> + fiil = bir seçenek (yapabilirsin)</div><p>must’tan farkı: must <u>kural/zorunluluk</u>, should <u>tavsiye</u>.</p>`, [['You should visit Göbeklitepe.', 'Göbeklitepe’yi ziyaret etmelisin.'], ['You should try the local food.', 'Yöresel yemekleri denemelisin.'], ['You could take a boat trip.', 'Bir tekne turuna çıkabilirsin.'], ['You shouldn’t walk alone at night.', 'Gece yalnız yürümemelisin.'], ['What should I see in Istanbul?', 'İstanbul’da neyi görmeliyim?']]),
          WD(),
          MC('Tavsiye: “Müzeyi görmelisin.”', ['You should see the museum.', 'You must to see the museum.', 'You should to see the museum.']),
          MC('Seçenek: “Taksiye binebilirsin.”', ['You could take a taxi.', 'You must take a taxi.', 'You mustn’t take a taxi.']),
          F('You ___ try the kebab here. It’s delicious!', 'should|must', '', 'Buradaki kebabı denemelisin. Çok lezzetli!'),
          F('You ___ drink the tap water. Buy bottled water.', 'shouldn’t|should not|mustn’t|shouldnt'),
          F('Acapulco is ___ of hotels and beaches.', 'full'),
          M([['beach', 'plaj'], ['market', 'çarşı'], ['famous', 'ünlü'], ['try', 'denemek'], ['miss', 'kaçırmak']]),
          O('Yöresel yemekleri denemelisiniz.', 'You should try the local food.'),
          O('Bir otobüs turuna katılabilirsiniz.', 'You could take a bus tour.'),
          W('Balıklıgöl’ü ziyaret etmelisiniz.', 'You should visit Balıklıgöl.'),
          W('Eski çarşıyı kaçırmamalısınız.', 'You shouldn’t miss the old market.|You should not miss the old market.|You mustn’t miss the old market.|You shouldn’t miss the old bazaar.'),
          W('İstanbul’da neyi görmeliyim?', 'What should I see in Istanbul?|What should I visit in Istanbul?')
        ]
      }
    ]
  });
})();
