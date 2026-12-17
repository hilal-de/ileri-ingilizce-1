// Ünite 2 — Zaman, mekân ve nezaket (kitap: Flight reservations, Timetables, Giving directions)
(function () {
  const { R, WD, MC, LI, F, O, M, W, unit } = H;
  unit({
    id: 'u2', num: 'II', title: 'Zaman, Mekân, Nezaket', tr: 'Tarih-saat, there is/are, have got, can/could, sorular, yer tarifi', icon: '🧭',
    open: [
      { q: 'A tourist asks: “Excuse me, where is the museum?” Give directions in 3–4 sentences.', tr: 'Bir turist müzenin yerini soruyor. 3–4 cümleyle yol tarifi ver.', model: 'Go straight on along this street. Take the second turning on the left. Then turn right at the traffic lights. The museum is on your left, next to the bank.', tips: 'go straight on / turn left/right / take the … turning / next to / opposite / on your left' },
      { q: 'Describe your kitchen or classroom using “There is / There are”.', tr: 'Mutfağını ya da sınıfını “There is / There are” ile anlat.', model: 'There is a big table in my kitchen. There are four chairs. There is a fridge next to the window. There are some plates on the shelf, but there isn’t a dishwasher.', tips: 'Tekil: There is a… · Çoğul: There are some… · Olumsuz: There isn’t / There aren’t any…' },
      { q: 'Write three polite requests a receptionist or a guest can make.', tr: 'Bir resepsiyonistin ya da misafirin kurabileceği 3 kibar rica cümlesi yaz.', model: 'Could you give me your passport, please? Would you like a room with a sea view? Could I have the bill, please?', tips: 'Could you…? / Could I have…? / Would you like…? / I’d like…' }
    ],
    lessons: [
      {
        id: 'u2l1', icon: '📅', title: 'Days, Months, Dates', sub: 'Günler, aylar, sıra sayıları, tarih',
        vocab: [['Monday', 'Pazartesi', 'mandey', '1️⃣'], ['Tuesday', 'Salı', 'tyuuzdey', '2️⃣'], ['Wednesday', 'Çarşamba', 'venzdey', '3️⃣'], ['Thursday', 'Perşembe', 'thörzdey', '4️⃣'], ['Friday', 'Cuma', 'fraydey', '5️⃣'], ['Saturday', 'Cumartesi', 'setırdey', '6️⃣'], ['Sunday', 'Pazar', 'sandey', '☀️'], ['January', 'Ocak', 'cenyuıri', '❄️'], ['February', 'Şubat', 'februıri', '🌨'], ['March', 'Mart', 'maarç', '🌱'], ['April', 'Nisan', 'eypril', '🌷'], ['May', 'Mayıs', 'mey', '🌸'], ['June', 'Haziran', 'cuun', '🌞'], ['July', 'Temmuz', 'culay', '🏖'], ['August', 'Ağustos', 'ogıst', '🍉'], ['September', 'Eylül', 'septembır', '🍂'], ['October', 'Ekim', 'oktoubır', '🎃'], ['November', 'Kasım', 'novembır', '🌧'], ['December', 'Aralık', 'disembır', '🎄'], ['birthday', 'doğum günü', 'börthdey', '🎂', 'My birthday is on 3rd May.'], ['week', 'hafta', 'wiik', '🗓'], ['today', 'bugün', 'tıdey', '📍'], ['tomorrow', 'yarın', 'tımorou', '➡️']],
        sent: [['What is the date today? — It is the twenty-first of September.', 'Bugün ayın kaçı? — 21 Eylül.'], ['My birthday is on the third of May.', 'Doğum günüm 3 Mayıs’ta.'], ['The flight is on Monday.', 'Uçuş pazartesi.']],
        summary: '<p>Gün ve ay isimleri <b>büyük harfle</b> yazılır. Tarih: <b>21st September</b> → “the twenty-first of September”. Sıra sayıları: 1st first, 2nd second, 3rd third, 4th fourth… 20th twentieth, 21st twenty-first. Günlerle <b>on</b>, aylarla <b>in</b>: on Monday, in May, on 3rd May.</p>',
        steps: [
          R('Haftanın günleri', `<p>Kitapta rezervasyon diyaloglarında sürekli tarih geçiyor (<i>Flight reservations</i>). Önce günler — <b>her zaman büyük harfle</b> yazılır.</p>`, [['Monday, Tuesday, Wednesday', 'Pazartesi, Salı, Çarşamba'], ['Thursday, Friday', 'Perşembe, Cuma'], ['Saturday, Sunday — the weekend', 'Cumartesi, Pazar — hafta sonu']]),
          WD([0, 1, 2, 3, 4, 5, 6]),
          MC('Wednesday hangi gün?', ['Çarşamba', 'Salı', 'Perşembe'], 'Yazılışı zor: We<b>d</b>nesday ama “venzdey” okunur.'),
          WD([7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]),
          R('Sıra sayıları ve tarih', `<table class="t"><tr><th>Yazım</th><th>Okunuş</th><th>Yazım</th><th>Okunuş</th></tr><tr><td>1st</td><td>first</td><td>11th</td><td>eleventh</td></tr><tr><td>2nd</td><td>second</td><td>12th</td><td>twelfth</td></tr><tr><td>3rd</td><td>third</td><td>20th</td><td>twentieth</td></tr><tr><td>4th</td><td>fourth</td><td>21st</td><td>twenty-first</td></tr><tr><td>5th</td><td>fifth</td><td>22nd</td><td>twenty-second</td></tr><tr><td>9th</td><td>ninth</td><td>31st</td><td>thirty-first</td></tr></table><div class="rule">Yazarken: <b>21 Sept</b> / 21st September<br>Okurken: “<b>the twenty-first of September</b>”</div><div class="tip">Edatlar: <b>on</b> + gün/tarih (on Monday, on 5th June) · <b>in</b> + ay/yıl/mevsim (in June, in 2025, in summer)</div>`, [['the first of January', '1 Ocak'], ['the twenty-first of September', '21 Eylül'], ['on Monday, in July', 'pazartesi günü, temmuzda']]),
          WD([19, 20, 21, 22]),
          LI('the third of May', ['3 Mayıs', '30 Mayıs', '3 Mart'], 'Hangi tarihi duydun?'),
          LI('Thursday', ['Perşembe', 'Salı', 'Cumartesi']),
          MC('“12th” nasıl okunur?', ['twelfth', 'twelveth', 'twelve']),
          MC('My birthday is ___ June.', ['in', 'on', 'at'], 'Ay ile <b>in</b>.', { full: 'My birthday is in June.' }),
          F('The flight is ___ Friday.', 'on', '(in / on / at)', 'Uçuş cuma günü.'),
          F('January, February, ___, April', 'March', '', 'Ocak, Şubat, …, Nisan'),
          M([['Monday', 'Pazartesi'], ['Thursday', 'Perşembe'], ['August', 'Ağustos'], ['October', 'Ekim'], ['tomorrow', 'yarın']]),
          O('Doğum günüm 3 Mayıs’ta.', 'My birthday is on the third of May.'),
          W('Bugün günlerden ne? — Bugün Salı.', 'What day is it today? It is Tuesday.|What day is it today? — It’s Tuesday.|What day is today? Today is Tuesday.'),
          W('Uçuş pazartesi günü.', 'The flight is on Monday.')
        ]
      },
      {
        id: 'u2l2', icon: '🕰', title: 'What time is it?', sub: 'Saatler, 12 ve 24 saat (Timetables)', scene: 'clock',
        vocab: [['o’clock', 'saat … (tam)', 'ıklok', '🕐', 'It is three o’clock.'], ['half past', 'buçuk', 'haaf paast', '🕧', 'half past six = 6:30'], ['quarter past', 'çeyrek geçiyor', 'kuortır paast', '🕒'], ['quarter to', 'çeyrek var', 'kuortır tu', '🕘'], ['minute', 'dakika', 'minit', '⏱'], ['hour', 'saat (süre)', 'auır', '⌛'], ['morning', 'sabah', 'morning', '🌅'], ['afternoon', 'öğleden sonra', 'aftırnuun', '🌤'], ['evening', 'akşam', 'iivning', '🌆'], ['timetable', 'tarife, ders/sefer programı', 'taymteybıl', '🗒'], ['early', 'erken', 'örli', '🐓'], ['late', 'geç', 'leyt', '🌙']],
        sent: [['What time is it? — It is half past two.', 'Saat kaç? — İki buçuk.'], ['The train leaves at 13.30.', 'Tren 13.30’da kalkıyor.'], ['Breakfast is from seven to ten.', 'Kahvaltı yediden ona kadar.']],
        summary: '<p><b>past</b> = geçiyor, <b>to</b> = var. 3:15 quarter past three · 3:30 half past three · 3:45 quarter to four. Saat söylerken <b>at</b>: at 7 o’clock. 24 saat: 13.30 = 1.30 p.m. (a.m. = öğleden önce, p.m. = öğleden sonra).</p>',
        steps: [
          R('Saat kaç?', `<p>Saat sorma: <b>What time is it?</b> Cevap: <b>It is …</b></p><table class="t"><tr><th>Saat</th><th>İngilizce</th><th>Türkçe</th></tr><tr><td>7:00</td><td>seven o’clock</td><td>saat yedi</td></tr><tr><td>7:15</td><td>quarter past seven</td><td>yediyi çeyrek geçiyor</td></tr><tr><td>7:30</td><td>half past seven</td><td>yedi buçuk</td></tr><tr><td>7:45</td><td>quarter to eight</td><td>sekize çeyrek var</td></tr><tr><td>7:10</td><td>ten past seven</td><td>yediyi on geçiyor</td></tr><tr><td>7:50</td><td>ten to eight</td><td>sekize on var</td></tr></table><div class="tip">Kolay yol: rakamları söyle → 7:45 = “seven forty-five”. İkisi de doğru.</div>`, null, { scene: 'clock', cap: 'Saat ilerliyor — İngilizcesini oku' }),
          WD(),
          R('24 saat ve a.m. / p.m.', `<p>Tren ve uçak tarifeleri 24 saat kullanır (<i>Timetables</i> ünitesi). Konuşurken genelde 12 saate çeviririz:</p><table class="t"><tr><th>Tarife</th><th>Konuşma</th></tr><tr><td>09.15</td><td>9.15 a.m. — quarter past nine in the morning</td></tr><tr><td>13.30</td><td>1.30 p.m. — half past one in the afternoon</td></tr><tr><td>18.57</td><td>6.57 p.m. — three minutes to seven in the evening</td></tr></table>`, [['The 12.26 arrives in Paris at 18.57.', '12.26 treni Paris’e 18.57’de varır.'], ['The train leaves at half past one.', 'Tren bir buçukta kalkar.']]),
          LI('It is half past four.', ['4:30', '4:15', '3:30'], 'Saat kaç?'),
          LI('It is quarter to nine.', ['8:45', '9:15', '9:45'], 'Saat kaç?'),
          MC('6:15 nasıl söylenir?', ['quarter past six', 'quarter to six', 'half past six']),
          MC('“20.00” konuşmada nasıl söylenir?', ['eight p.m.', 'eight a.m.', 'twenty a.m.']),
          F('The museum opens ___ 9 o’clock.', 'at', '(in / on / at)', 'Müze saat 9’da açılır.'),
          F('3:30 = half ___ three', 'past'),
          M([['early', 'erken'], ['late', 'geç'], ['hour', 'saat (süre)'], ['minute', 'dakika'], ['timetable', 'tarife']]),
          O('Saat kaç?', 'What time is it?'),
          W('Kahvaltı saat yedide.', 'Breakfast is at seven.|Breakfast is at seven o’clock.|Breakfast is at 7 o’clock.|Breakfast is at 7.'),
          W('Saat iki buçuk.', 'It is half past two.|It is two thirty.')
        ]
      },
      {
        id: 'u2l3', icon: '🏨', title: 'There is / There are', sub: 'Var / yok, some / any, sayılabilen isimler',
        vocab: [['there is', '(tekil) var', 'deır iz', '☝️'], ['there are', '(çoğul) var', 'deır aar', '✌️'], ['some', 'biraz, birkaç (olumlu)', 'sam', '🤏'], ['any', 'hiç (olumsuz/soru)', 'eni', '❔'], ['bread', 'ekmek', 'bred', '🍞'], ['water', 'su', 'votır', '💧'], ['information', 'bilgi', 'infırmeyşın', 'ℹ️', 'Can I have some information?'], ['discount', 'indirim', 'diskaunt', '🏷', 'Is there a discount for children?'], ['restaurant', 'restoran', 'restıront', '🍽'], ['swimming pool', 'yüzme havuzu', 'swiming puul', '🏊'], ['chair', 'sandalye', 'çeır', '🪑'], ['table', 'masa', 'teybıl', '🍽'], ['fridge', 'buzdolabı', 'fric', '🧊'], ['how many', 'kaç tane', 'hau meni', '🔢'], ['how much', 'ne kadar (sayılamayan)', 'hau maç', '⚖️']],
        sent: [['There is a swimming pool in the hotel.', 'Otelde bir yüzme havuzu var.'], ['There are some apples on the table.', 'Masada birkaç elma var.'], ['Is there a discount for children?', 'Çocuklar için indirim var mı?'], ['There isn’t any milk in the fridge.', 'Buzdolabında hiç süt yok.']],
        summary: '<p>Tekil/sayılamayan: <b>There is</b> (There’s). Çoğul: <b>There are</b>. Olumsuz: <b>There isn’t / There aren’t</b>. Soru: <b>Is there…? / Are there…?</b> Olumlu cümlede <b>some</b>, olumsuz ve soruda <b>any</b>. Sayılabilen: <b>how many</b>, sayılamayan (water, bread, information, money): <b>how much</b>.</p>',
        steps: [
          R('“Var” demek', `<p>Türkçedeki “var / yok” için İngilizcede <b>there is / there are</b> kullanılır.</p><table class="t"><tr><th></th><th>Tekil / sayılamayan</th><th>Çoğul</th></tr><tr><td>Olumlu</td><td>There <b>is</b> a pool.</td><td>There <b>are</b> two pools.</td></tr><tr><td>Olumsuz</td><td>There <b>isn’t</b> a pool.</td><td>There <b>aren’t</b> any pools.</td></tr><tr><td>Soru</td><td><b>Is there</b> a pool?</td><td><b>Are there</b> any pools?</td></tr></table>`, [['There is a restaurant in the hotel.', 'Otelde bir restoran var.'], ['There are 120 rooms.', '120 oda var.'], ['Is there a bus to the airport? — Yes, there is.', 'Havaalanına otobüs var mı? — Evet, var.']], { scene: 'hotel', cap: 'Otel — katlar ve odalar' }),
          WD(),
          R('Sayılabilen / sayılamayan', `<p>Kitabın <i>Rail enquiries</i> ünitesinde bu konu var. Bazı isimler sayılabilir (an apple, two apples), bazıları sayılamaz (water, bread, money, <b>information</b>, advice, luggage).</p><div class="rule">Sayılamayanlarda <b>a/an</b> ve <b>-s</b> yok: <s>an information</s>, <s>informations</s> ✗ → <b>some information</b> ✓</div><table class="t"><tr><th></th><th>Sayılabilen</th><th>Sayılamayan</th></tr><tr><td>Olumlu</td><td>some apples</td><td>some water</td></tr><tr><td>Olumsuz/soru</td><td>any apples</td><td>any water</td></tr><tr><td>Miktar sorusu</td><td><b>How many</b> rooms?</td><td><b>How much</b> money?</td></tr></table>`, [['Can I have some information about trains?', 'Trenler hakkında biraz bilgi alabilir miyim?'], ['How many rooms are there?', 'Kaç oda var?'], ['How much water is there?', 'Ne kadar su var?']]),
          MC('There ___ a fridge in the kitchen.', ['is', 'are', 'be'], '', { full: 'There is a fridge in the kitchen.' }),
          MC('There ___ four chairs.', ['are', 'is', 'am'], '', { full: 'There are four chairs.' }),
          MC('Hangisi doğru?', ['Can I have some information?', 'Can I have an information?', 'Can I have some informations?']),
          MC('___ there any eggs?', ['Are', 'Is', 'Do'], '', { full: 'Are there any eggs?' }),
          MC('How ___ bread do we need?', ['much', 'many', 'any'], 'bread sayılamaz → <b>much</b>.', { full: 'How much bread do we need?' }),
          F('There aren’t ___ tomatoes.', 'any', '(some / any)', 'Hiç domates yok.'),
          F('There are ___ plates on the table.', 'some', '(some / any)', 'Masada birkaç tabak var.'),
          F('How ___ people are there?', 'many', '(much / many)'),
          F('___ there a discount for children?', 'Is', '', 'Çocuklara indirim var mı?'),
          O('Otelde bir yüzme havuzu var.', 'There is a swimming pool in the hotel.'),
          O('Buzdolabında hiç süt yok.', 'There isn’t any milk in the fridge.'),
          W('Mutfakta iki buzdolabı var.', 'There are two fridges in the kitchen.'),
          W('Yakınlarda bir restoran var mı?', 'Is there a restaurant near here?|Is there a restaurant nearby?|Is there a restaurant near here'),
          W('Kaç oda var?', 'How many rooms are there?')
        ]
      },
      {
        id: 'u2l4', icon: '🎒', title: 'Have got / Has got', sub: 'Sahip olmak (Flight reservations — Language study 2)',
        vocab: [['have got', 'sahip olmak, -si var', 'hev got', '🤲'], ['has got', '(he/she/it) -si var', 'hez got', '🫴'], ['passport', 'pasaport', 'paaspoort', '🛂', 'Have you got your passport?'], ['credit card', 'kredi kartı', 'kredit kaard', '💳'], ['luggage', 'bagaj, valiz (sayılamaz)', 'lagic', '🧳'], ['brother', 'erkek kardeş', 'bradır', '👦'], ['sister', 'kız kardeş', 'sistır', '👧'], ['car', 'araba', 'kaar', '🚗'], ['umbrella', 'şemsiye', 'ambrela', '☂️'], ['reservation', 'rezervasyon', 'rezırveyşın', '📋', 'Have you got a reservation?']],
        sent: [['I have got a reservation.', 'Rezervasyonum var.'], ['Have you got your passport? — Yes, I have.', 'Pasaportun yanında mı? — Evet.'], ['She has got two sisters.', 'Onun iki kız kardeşi var.']],
        summary: '<p>I/you/we/they <b>have got</b> (’ve got) · he/she/it <b>has got</b> (’s got). Olumsuz: <b>haven’t got / hasn’t got</b>. Soru: <b>Have you got…? Has she got…?</b> — Yes, I have. / No, she hasn’t.</p>',
        steps: [
          R('“Benim … var”', `<p>Türkçede “Arabam <b>var</b>” deriz; İngilizcede <b>I have got a car</b> (bende bir araba var). İngiliz İngilizcesinde (kitabın dili) çok yaygındır.</p><table class="t"><tr><th>Özne</th><th>Olumlu</th><th>Olumsuz</th><th>Soru</th></tr><tr><td>I / you / we / they</td><td>have got (’ve got)</td><td>haven’t got</td><td>Have you got…?</td></tr><tr><td>he / she / it</td><td>has got (’s got)</td><td>hasn’t got</td><td>Has she got…?</td></tr></table>`, [['I’ve got a reservation.', 'Rezervasyonum var.'], ['He hasn’t got a passport.', 'Onun pasaportu yok.'], ['Have you got your ticket with you? — Yes, I have.', 'Biletin yanında mı? — Evet.']]),
          WD(),
          R('Dikkat: “There is” ile karıştırma', `<div class="rule"><b>There is</b> a pool. → Bir havuz <u>var</u> (bir yerde).<br>The hotel <b>has got</b> a pool. → Otelin bir havuzu <u>var</u> (sahiplik).</div><div class="tip">Amerikan İngilizcesinde aynı anlam: <b>I have a car. Do you have a car?</b> İkisi de doğru.</div>`),
          MC('She ___ two brothers.', ['has got', 'have got', 'is got'], '', { full: 'She has got two brothers.' }),
          MC('___ you got a credit card?', ['Have', 'Has', 'Are'], '', { full: 'Have you got a credit card?' }),
          MC('Has he got a car? — No, he ___.', ['hasn’t', 'haven’t', 'isn’t'], '', { full: 'No, he hasn’t.' }),
          F('We ___ got a big kitchen.', 'have', '(have / has)', 'Büyük bir mutfağımız var.'),
          F('The hotel ___ got a swimming pool.', 'has', '(have / has)'),
          F('I ___ got any luggage.', 'haven’t|have not|havent', 'olumsuz', 'Hiç bavulum yok.'),
          O('Pasaportun yanında mı?', 'Have you got your passport?'),
          O('Onun iki kız kardeşi var.', 'She has got two sisters.', '', ['He has got two sisters.']),
          W('Bir rezervasyonum var.', 'I have got a reservation.|I have a reservation.'),
          W('Onun (erkek) arabası yok.', 'He has not got a car.|He doesn’t have a car.|He has no car.'),
          W('Şemsiyen var mı?', 'Have you got an umbrella?|Do you have an umbrella?')
        ]
      },
      {
        id: 'u2l5', icon: '🙏', title: 'Can, Could, Would', sub: 'Yetenek ve kibar ricalar (Polite requests)',
        vocab: [['can', '-ebilmek', 'ken', '💪', 'I can cook.'], ['can’t', '-emez', 'kaant', '🙅'], ['could', '-ebilir misiniz (kibar)', 'kud', '🎩', 'Could you help me?'], ['would like', 'istemek (kibar)', 'vud layk', '🌹', 'I would like a coffee.'], ['help', 'yardım etmek', 'help', '🆘'], ['swim', 'yüzmek', 'swim', '🏊'], ['drive', 'araba sürmek', 'drayv', '🚗'], ['speak', 'konuşmak', 'spiik', '🗣'], ['bill', 'hesap (restoran)', 'bil', '🧾', 'Could I have the bill, please?'], ['menu', 'menü', 'menyu', '📜'], ['coffee', 'kahve', 'kofi', '☕'], ['window seat', 'cam kenarı koltuk', 'vindou siit', '🪟']],
        sent: [['I can speak English a little.', 'Biraz İngilizce konuşabiliyorum.'], ['Could you give me your passport, please?', 'Pasaportunuzu verebilir misiniz lütfen?'], ['Would you like a window seat?', 'Cam kenarı koltuk ister misiniz?'], ['I’d like a single room, please.', 'Tek kişilik bir oda istiyorum lütfen.']],
        summary: '<p><b>can</b> + fiil (yalın): I can swim. — Değişmez: he <b>can</b> (<s>cans</s>). Kibar rica: <b>Could you…?</b> / <b>Could I have…?</b> Teklif: <b>Would you like…?</b> İstek: <b>I’d like…</b> (I would like).</p>',
        steps: [
          R('can = -ebilmek', `<div class="rule">Özne + <b>can</b> + fiil (yalın hâli)</div><p>Bütün öznelerle aynı: I can, she can, they can. Fiile <b>-s</b>, <b>to</b> eklenmez.</p><table class="t"><tr><td>Olumlu</td><td>She <b>can</b> cook Italian food.</td></tr><tr><td>Olumsuz</td><td>I <b>can’t</b> (cannot) drive.</td></tr><tr><td>Soru</td><td><b>Can</b> you swim? — Yes, I can. / No, I can’t.</td></tr></table><div class="warn"><s>She cans cook</s> ✗ · <s>I can to swim</s> ✗</div>`, [['I can cook.', 'Yemek yapabilirim.'], ['He can’t speak French.', 'O Fransızca konuşamaz.'], ['Can you help me?', 'Bana yardım edebilir misin?']]),
          WD(),
          R('Turizmde kibarlık: Could / Would', `<p>Kitapta müşteriyle konuşurken hep kibar kalıplar kullanılır (<i>Polite/formal requests</i>):</p><table class="t"><tr><th>Amaç</th><th>Kalıp</th><th>Örnek</th></tr><tr><td>Rica</td><td><b>Could you</b> + fiil…?</td><td>Could you wait a minute, please?</td></tr><tr><td>Bir şey isteme</td><td><b>Could I have</b>…?</td><td>Could I have the bill, please?</td></tr><tr><td>Teklif</td><td><b>Would you like</b>…?</td><td>Would you like a coffee?</td></tr><tr><td>Kendi isteğin</td><td><b>I’d like</b>… (I would like)</td><td>I’d like a table for two.</td></tr></table><div class="tip">“I want” kaba kaçabilir; müşteriye her zaman <b>I’d like</b> / <b>Would you like</b>.</div>`, [['Could you spell your name, please?', 'Adınızı heceler misiniz lütfen?'], ['Would you like to book a return ticket?', 'Gidiş-dönüş bilet almak ister misiniz?'], ['I’d like to book a flight to London.', 'Londra’ya bir uçuş ayırtmak istiyorum.']]),
          MC('She ___ swim very well.', ['can', 'cans', 'can to'], '', { full: 'She can swim very well.' }),
          MC('Müşteriye kibarca kahve teklif et:', ['Would you like a coffee?', 'You want coffee?', 'Do you can a coffee?'], '', { full: 'Would you like a coffee?' }),
          MC('Restoranda hesabı kibarca iste:', ['Could I have the bill, please?', 'Give me the bill.', 'I can bill?'], '', { full: 'Could I have the bill, please?' }),
          F('I ___ drive. I haven’t got a licence.', 'can’t|cannot|can not|cant', '(can / can’t)', 'Araba süremem. Ehliyetim yok.'),
          F('___ you like a window seat?', 'Would', '', 'Cam kenarı ister misiniz?'),
          F('I’d ___ a single room, please.', 'like', '', 'Tek kişilik oda istiyorum.'),
          M([['can', '-ebilmek'], ['could you…?', '…ebilir misiniz?'], ['would you like…?', '…ister misiniz?'], ['bill', 'hesap'], ['help', 'yardım etmek']]),
          O('Bana yardım edebilir misiniz?', 'Could you help me?', '', ['Can you help me?']),
          O('Tek kişilik bir oda istiyorum lütfen.', 'I would like a single room, please.'),
          W('Ben İngilizce konuşabilirim.', 'I can speak English.'),
          W('Pasaportunuzu verebilir misiniz lütfen?', 'Could you give me your passport, please?|Can you give me your passport, please?|Could you give me your passport please'),
          W('Bir kahve ister misiniz?', 'Would you like a coffee?|Would you like some coffee?')
        ]
      },
      {
        id: 'u2l6', icon: '❔', title: 'Wh- Questions', sub: 'Soru kelimeleri (Changes and cancellations)',
        vocab: [['what', 'ne', 'vat', '❓'], ['where', 'nerede, nereye', 'veır', '📍'], ['when', 'ne zaman', 'ven', '⏰'], ['who', 'kim', 'huu', '🧑'], ['why', 'neden', 'vay', '🤔'], ['how', 'nasıl', 'hau', '🛠'], ['which', 'hangi', 'viç', '👈👉'], ['how long', 'ne kadar süre', 'hau long', '⏳'], ['how old', 'kaç yaşında', 'hauould', '🎂'], ['what time', 'saat kaçta', 'vat taym', '🕐'], ['change', 'değiştirmek; değişiklik', 'çeync', '🔄'], ['cancel', 'iptal etmek', 'kensıl', '❌', 'I want to cancel my booking.']],
        sent: [['Where are you flying to?', 'Nereye uçuyorsunuz?'], ['When do you want to fly?', 'Ne zaman uçmak istiyorsunuz?'], ['Which flight are you taking?', 'Hangi uçuşa biniyorsunuz?'], ['Why do you want to cancel?', 'Neden iptal etmek istiyorsunuz?']],
        summary: '<p>Soru kelimesi + (yardımcı fiil) + özne + fiil: <b>Where are</b> you from? · <b>What time does</b> the train leave? · <b>How long</b> is the flight?</p>',
        steps: [
          R('Soru kelimeleri', `<table class="t"><tr><th>Kelime</th><th>Anlam</th><th>Örnek</th></tr><tr><td>What</td><td>ne</td><td>What is your name?</td></tr><tr><td>Where</td><td>nerede/nereye</td><td>Where are you from?</td></tr><tr><td>When</td><td>ne zaman</td><td>When is the flight?</td></tr><tr><td>What time</td><td>saat kaçta</td><td>What time is breakfast?</td></tr><tr><td>Who</td><td>kim</td><td>Who is the manager?</td></tr><tr><td>Why</td><td>neden</td><td>Why are you late?</td></tr><tr><td>How</td><td>nasıl</td><td>How are you?</td></tr><tr><td>Which</td><td>hangi (seçenekler arasından)</td><td>Which room is mine?</td></tr><tr><td>How long</td><td>ne kadar süre</td><td>How long is the trip?</td></tr><tr><td>How many / much</td><td>kaç tane / ne kadar</td><td>How much is it?</td></tr></table>`),
          WD(),
          R('Soru cümlesinin sırası', `<div class="rule">Soru kelimesi + <b>to be</b> + özne …?<br>Where <b>are</b> you from?<br><br>Soru kelimesi + <b>do/does/can…</b> + özne + fiil?<br>When <b>do</b> you <b>want</b> to fly?</div><p>Kitaptaki diyalog örnekleri:</p>`, [['Where are you flying to?', 'Nereye uçuyorsunuz?'], ['When do you want to fly?', 'Ne zaman uçmak istiyorsunuz?'], ['Which date would you prefer?', 'Hangi tarihi tercih edersiniz?'], ['What is the flight number?', 'Uçuş numarası ne?']]),
          MC('___ are you from? — I’m from Turkey.', ['Where', 'When', 'Who'], '', { full: 'Where are you from?' }),
          MC('___ is the flight? — On Monday.', ['When', 'Where', 'Why'], '', { full: 'When is the flight?' }),
          MC('___ is the room? — It’s 80 euros.', ['How much', 'How many', 'How long'], '', { full: 'How much is the room?' }),
          MC('___ is your manager? — Mr Woods.', ['Who', 'What', 'Which'], '', { full: 'Who is your manager?' }),
          F('___ old are you? — I’m 20.', 'How'),
          F('___ do you want to cancel? — Because I am ill.', 'Why', '', '— Çünkü hastayım.'),
          F('___ time does the train leave?', 'What'),
          M([['where', 'nerede'], ['when', 'ne zaman'], ['why', 'neden'], ['which', 'hangi'], ['who', 'kim']]),
          O('Nereye uçuyorsunuz?', 'Where are you flying to?'),
          O('Uçuş numarası ne?', 'What is the flight number?'),
          W('Kahvaltı saat kaçta?', 'What time is breakfast?|When is breakfast?'),
          W('Nerelisin?', 'Where are you from?'),
          W('Uçuş ne kadar sürüyor?', 'How long is the flight?|How long does the flight take?')
        ]
      },
      {
        id: 'u2l7', icon: '🗺', title: 'In, On, At & Directions', sub: 'Edatlar ve yol tarifi (Giving directions)', scene: 'map',
        vocab: [['in', 'içinde; (ay/yıl)', 'in', '📦'], ['on', 'üstünde; (gün)', 'on', '🔝'], ['at', '-de (nokta/saat)', 'et', '📍'], ['next to', 'yanında', 'nekst tu', '↔️'], ['opposite', 'karşısında', 'opızit', '🔁'], ['between', 'arasında', 'bitviin', '⏸'], ['behind', 'arkasında', 'bihaynd', '🔙'], ['in front of', 'önünde', 'in frant ov', '⏩'], ['turn left', 'sola dön', 'törn left', '⬅️'], ['turn right', 'sağa dön', 'törn rayt', '➡️'], ['go straight on', 'düz git', 'gou streyt on', '⬆️'], ['street', 'sokak, cadde', 'striit', '🛣'], ['traffic lights', 'trafik ışıkları', 'trefik layts', '🚦'], ['upstairs', 'üst katta', 'apsteırz', '⬆️'], ['downstairs', 'alt katta', 'daunsteırz', '⬇️'], ['floor', 'kat; zemin', 'floor', '🏢']],
        sent: [['Go down this street and take the third turning on the left.', 'Bu caddeden aşağı in ve soldaki üçüncü sokağa sap.'], ['The restaurant is upstairs.', 'Restoran üst katta.'], ['The bank is opposite the hotel.', 'Banka otelin karşısında.'], ['The duty-free shop is on the right.', 'Gümrüksüz mağaza sağda.']],
        summary: '<p>Zaman: <b>at</b> 7 o’clock · <b>on</b> Monday / 5th May · <b>in</b> June / 2025 / the morning. Yer: <b>in</b> the room · <b>on</b> the table / the first floor · <b>at</b> the airport. Yol tarifi: go straight on, turn left/right, take the second turning on the right, it’s on your left, next to / opposite / between.</p>',
        steps: [
          R('Zaman edatları: at, on, in', `<table class="t"><tr><th>Edat</th><th>Ne ile?</th><th>Örnek</th></tr><tr><td><b>at</b></td><td>saat, an</td><td>at 9 o’clock, at night, at the weekend</td></tr><tr><td><b>on</b></td><td>gün, tarih</td><td>on Monday, on 3rd May, on my birthday</td></tr><tr><td><b>in</b></td><td>ay, yıl, mevsim, gün parçası</td><td>in July, in 2025, in summer, in the morning</td></tr></table><div class="tip">Küçükten büyüğe: <b>at</b> (nokta) → <b>on</b> (gün) → <b>in</b> (daha uzun dönem).</div>`),
          R('Yer edatları', `<table class="t"><tr><th>Edat</th><th>Anlam</th><th>Örnek</th></tr><tr><td>in</td><td>içinde</td><td>in the kitchen, in London</td></tr><tr><td>on</td><td>üstünde / katta</td><td>on the table, on the first floor</td></tr><tr><td>at</td><td>bir noktada</td><td>at the airport, at the reception</td></tr><tr><td>next to</td><td>yanında</td><td>next to the bank</td></tr><tr><td>opposite</td><td>karşısında</td><td>opposite the hotel</td></tr><tr><td>between</td><td>arasında</td><td>between the bank and the café</td></tr></table>`, null, { scene: 'map', cap: 'Sokak haritası — yürüyen işaret “sen”sin' }),
          WD(),
          R('Yol tarifi vermek', `<p>Kitabın <i>Giving directions</i> ünitesindeki kalıplar:</p>`, [['Excuse me, where is the museum?', 'Affedersiniz, müze nerede?'], ['Go straight on.', 'Düz gidin.'], ['Take the second turning on the right.', 'Sağdaki ikinci sokağa sapın.'], ['Turn left at the traffic lights.', 'Trafik ışıklarından sola dönün.'], ['It’s on your left, next to the bank.', 'Solunuzda, bankanın yanında.'], ['Take the stairs to the first floor, then turn right.', 'Merdivenle birinci kata çıkın, sonra sağa dönün.']]),
          MC('The meeting is ___ Monday.', ['on', 'in', 'at'], '', { full: 'The meeting is on Monday.' }),
          MC('The flight leaves ___ 6 p.m.', ['at', 'on', 'in'], '', { full: 'The flight leaves at 6 p.m.' }),
          MC('We go on holiday ___ August.', ['in', 'on', 'at'], '', { full: 'We go on holiday in August.' }),
          MC('“Karşısında” hangisi?', ['opposite', 'next to', 'behind']),
          F('The restaurant is ___ the first floor.', 'on', '(in / on / at)'),
          F('I’m waiting ___ the airport.', 'at', '(in / on / at)'),
          F('Turn ___ at the traffic lights. (sola)', 'left'),
          M([['next to', 'yanında'], ['opposite', 'karşısında'], ['between', 'arasında'], ['behind', 'arkasında'], ['upstairs', 'üst katta']]),
          O('Trafik ışıklarından sağa dönün.', 'Turn right at the traffic lights.'),
          O('Banka otelin karşısında.', 'The bank is opposite the hotel.'),
          W('Düz gidin ve sola dönün.', 'Go straight on and turn left.|Go straight and turn left.|Go straight ahead and turn left.'),
          W('Restoran üst katta.', 'The restaurant is upstairs.'),
          W('Müze bankanın yanında.', 'The museum is next to the bank.')
        ]
      }
    ]
  });
})();
