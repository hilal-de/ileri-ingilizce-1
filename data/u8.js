// Ünite 8 — Past Perfect (EnglishClub) · Ünite 9 — Mutfak İngilizcesi ve Genel Tekrar
(function () {
  const { R, WD, MC, LI, F, O, M, W, unit } = H;
  unit({
    id: 'u8', num: 'VIII', title: 'Past Perfect', tr: 'had + V3 · geçmişten de önce', icon: '🕯',
    open: [
      { q: 'Complete the story using the Past Perfect: “When I arrived at the station, …”', tr: 'Hikâyeyi Past Perfect ile tamamla: “İstasyona vardığımda …”', model: 'When I arrived at the station, the train had already left. I had missed it by five minutes. I was angry because I had got up late. I hadn’t heard my alarm.', tips: 'Önce olan: had + V3 (had left). Sonra olan: V2 (arrived).' },
      { q: 'Write 3 sentences about yourself: “Before I started university, I had never…”', tr: '“Üniversiteye başlamadan önce hiç …mamıştım” ile 3 cümle.', model: 'Before I started university, I had never lived alone. I had never cooked for a lot of people. I had never studied English seriously.', tips: 'had never + V3' }
    ],
    lessons: [
      {
        id: 'u8l1', icon: '🕯', title: 'Past Perfect', sub: 'had + V3: geçmişteki geçmiş', scene: 'tl_pastperf',
        vocab: [['had left', 'ayrılmıştı', 'hed left', '🚂'], ['had eaten', 'yemişti', 'hed iitın', '🍽'], ['had finished', 'bitirmişti', 'hed finişt', '🏁'], ['before', '-den önce', 'bifoor', '⏮'], ['after', '-den sonra', 'aftır', '⏭'], ['by the time', '-dığında (çoktan)', 'bay dı taym', '⌛'], ['when', '-dığında', 'ven', '⏰'], ['station', 'istasyon', 'steyşın', '🚉'], ['hungry', 'aç', 'hangri', '😋'], ['miss', 'kaçırmak', 'mis', '😩'], ['already', 'çoktan', 'olredi', '✅']],
        sent: [['When we arrived, the train had left.', 'Vardığımızda tren gitmişti.'], ['I wasn’t hungry. I had just eaten.', 'Aç değildim. Az önce yemiştim.'], ['They were hungry. They had not eaten for five hours.', 'Açtılar. Beş saattir yememişlerdi.'], ['I didn’t know who he was. I had never seen him before.', 'Kim olduğunu bilmiyordum. Onu daha önce hiç görmemiştim.']],
        summary: '<p><b>had + V3</b> (bütün öznelerle aynı; kısaltma: I’d, she’d). Geçmişteki iki olaydan <b>önce olanı</b> anlatır. Türkçedeki <b>-mıştı</b> eki: gitmişti, yemişti. Olumsuz: hadn’t + V3. Soru: Had you…?</p>',
        steps: [
          R('Geçmişin de geçmişi', `<p>Geçmişte iki olay var. Hangisi <b>önce</b> oldu? Önce olana <b>Past Perfect</b> (had + V3), sonra olana <b>Past Simple</b>.</p><div class="rule">Tren saat 9’da kalktı. Biz 9.10’da vardık.<br>→ When we <b>arrived</b> (2), the train <b>had left</b> (1).<br>Vardığımızda tren <b>gitmişti</b>.</div><table class="t"><tr><th>Olumlu</th><th>Olumsuz</th><th>Soru</th></tr><tr><td>I had finished.</td><td>I hadn’t finished.</td><td>Had you finished?</td></tr><tr><td>She’d left.</td><td>She hadn’t left.</td><td>Had she left?</td></tr></table>`, [['When we arrived, the train had left.', 'Vardığımızda tren gitmişti.'], ['I had finished my work before he called.', 'O aramadan önce işimi bitirmiştim.']], { k: 'EnglishClub: Past Perfect', scene: 'tl_pastperf', cap: '1 önce oldu, 2 sonra' }),
          WD(),
          R('Sebep ve arka plan', `<p>Geçmişteki bir durumun <b>sebebini</b> anlatırken de kullanılır:</p>`, [['I wasn’t hungry. I had just eaten.', 'Aç değildim. Az önce yemiştim.'], ['They were tired because they had worked all day.', 'Bütün gün çalışmış oldukları için yorgundular.'], ['Mary wasn’t at home when I arrived. — Really? Where had she gone?', 'Vardığımda Mary evde değildi. — Gerçekten mi? Nereye gitmişti?']]),
          MC('When I got to the party, Ali ___ home.', ['had gone', 'has gone', 'goes'], '', { full: 'When I got to the party, Ali had gone home.' }),
          MC('Hangisi önce oldu? “When she arrived, we had eaten.”', ['Biz yedik', 'O geldi', 'Aynı anda']),
          MC('I didn’t know him. I ___ him before.', ['had never seen', 'have never seen', 'never see'], '', { full: 'I had never seen him before.' }),
          F('The film ___ (start) when we got to the cinema.', 'had started|’d started'),
          F('She was sad because she ___ (lose) her bag.', 'had lost|’d lost'),
          F('___ you finished before he arrived?', 'Had'),
          F('We ___ (not / book) a table, so we waited.', 'hadn’t booked|had not booked|hadnt booked'),
          O('Vardığımızda tren gitmişti.', 'When we arrived, the train had left.'),
          W('Aç değildim; az önce yemiştim.', 'I wasn’t hungry. I had just eaten.|I was not hungry. I had just eaten.|I wasn’t hungry because I had just eaten.'),
          W('Daha önce hiç uçağa binmemiştim.', 'I had never flown before.|I had never been on a plane before.|I had never taken a plane before.'),
          W('Misafirler geldiğinde yemeği bitirmiştim.', 'I had finished the meal when the guests arrived.|When the guests arrived, I had finished the meal.|When the guests arrived, I had finished cooking.|I had finished cooking when the guests arrived.')
        ]
      },
      {
        id: 'u8l2', icon: '🗣', title: 'He said that he had…', sub: 'Dolaylı anlatım ve 4 zamanın karşılaştırması',
        vocab: [['said', 'dedi (say)', 'sed', '💬'], ['told', 'söyledi, anlattı (tell)', 'tould', '🗣'], ['explained', 'açıkladı', 'ikspleynd', '📢'], ['thought', 'düşündü (think)', 'thoot', '💭'], ['wondered', 'merak etti', 'wandırd', '❓'], ['asked', 'sordu', 'aaskt', '🙋'], ['window', 'pencere', 'vindou', '🪟'], ['stationmaster', 'istasyon şefi', 'steyşınmaastır', '👮']],
        sent: [['He explained that he had closed the window.', 'Pencereyi kapattığını açıkladı.'], ['She said that she had seen the film.', 'Filmi gördüğünü söyledi.'], ['The stationmaster said: “The train has left.” → He said the train had left.', 'İstasyon şefi: “Tren gitti.” → Trenin gitmiş olduğunu söyledi.']],
        summary: '<p>said / told / explained / thought + that + <b>had + V3</b>. Present Perfect (has left) <b>şimdiden</b> bakar; Past Perfect (had left) <b>geçmişteki bir andan</b> bakar.</p>',
        steps: [
          R('Başkasının sözünü aktarmak', `<p>Geçmişte biri “Pencereyi kapattım” dediyse, aktarırken zaman bir adım geriye kayar:</p><div class="rule">“I <b>closed</b> the window.” → He explained that he <b>had closed</b> the window.<br>“The train <b>has left</b>.” → He said the train <b>had left</b>.</div><p>Bu fiillerden sonra sık görülür: <b>said, told, asked, thought, wondered, explained</b>.</p>`, [['He explained that he had closed the window.', 'Pencereyi kapattığını açıkladı.'], ['I thought you had gone home.', 'Eve gittiğini sanmıştım.']], { k: 'EnglishClub: Past Perfect' }),
          WD(),
          R('Dört zaman yan yana', `<table class="t"><tr><th>Zaman</th><th>Yapı</th><th>Türkçe</th><th>Örnek</th></tr><tr><td>Present Simple</td><td>V1 / V1+s</td><td>-r (geniş)</td><td>She <b>cooks</b> every day.</td></tr><tr><td>Past Simple</td><td>V2</td><td>-dı</td><td>She <b>cooked</b> yesterday.</td></tr><tr><td>Present Perfect</td><td>have/has + V3</td><td>-dı (etkisi şimdi) / -dır</td><td>She <b>has cooked</b> for 100 people.</td></tr><tr><td>Past Perfect</td><td>had + V3</td><td>-mıştı</td><td>She <b>had cooked</b> before we arrived.</td></tr></table>`, null, { scene: 'tl_pastperf' }),
          MC('“I have finished.” → She said that she ___.', ['had finished', 'has finished', 'finishes']),
          MC('She ___ every day. (cook)', ['cooks', 'has cooked', 'had cooked']),
          MC('When I called, she ___ already ___.', ['had / left', 'has / left', 'did / leave']),
          MC('I ___ to Paris three times. (deneyim, şu ana kadar)', ['have been', 'had been', 'was']),
          F('He told me that he ___ (lose) his passport.', 'had lost|’d lost'),
          F('I thought you ___ (go) home.', 'had gone|’d gone'),
          F('Yesterday I ___ (meet) an old friend.', 'met'),
          F('She ___ (work) here since 2020.', 'has worked|’s worked|has been working'),
          O('Filmi gördüğünü söyledi.', 'She said that she had seen the film.', '', ['He said that he had seen the film.']),
          W('Eve gittiğini sanmıştım.', 'I thought you had gone home.|I thought that you had gone home.'),
          W('Pasaportunu kaybettiğini söyledi.', 'He said that he had lost his passport.|She said that she had lost her passport.|He said he had lost his passport.|She said she had lost her passport.')
        ]
      }
    ]
  });

  unit({
    id: 'u9', num: 'IX', title: 'Mutfak ve Genel Tekrar', tr: 'Mutfak İngilizcesi, edilgen yapı, will, karışık tekrar', icon: '👩‍🍳',
    open: [
      { q: 'Write a simple recipe in English (ingredients + 4–5 steps).', tr: 'İngilizce basit bir tarif yaz (malzemeler + 4–5 adım).', model: 'Lentil soup. Ingredients: one cup of red lentils, one onion, one carrot, two spoons of butter, salt, water. First, chop the onion and the carrot. Then fry them in butter. Add the lentils and water. Boil for twenty minutes. Finally, blend the soup and add salt.', tips: 'Emir kipi: Chop… Fry… Add… Boil… · Sıra: first, then, after that, finally' },
      { q: 'Explain how a famous dish from your region is made, using the passive.', tr: 'Bölgenin ünlü bir yemeğinin nasıl yapıldığını edilgen yapıyla anlat.', model: 'Çiğ köfte is made in Şanlıurfa. Fine bulgur is mixed with isot pepper and onion. The mixture is kneaded for a long time. It is served with lettuce and lemon.', tips: 'is/are + V3: is made, is mixed, is kneaded, is served' },
      { q: 'Write a paragraph about yourself using four tenses: Present Simple, Past Simple, Present Perfect and going to/will.', tr: 'Kendini 4 zaman kullanarak anlatan bir paragraf yaz.', model: 'I am a student at Harran University and I study cookery. Last year I worked in a restaurant in the summer. I have learned a lot about Turkish cuisine since then. In the future I am going to work in a big hotel, and one day I will open my own restaurant.', tips: 'Her cümlede zaman ifadesine dikkat: every day / last year / since / in the future' }
    ],
    lessons: [
      {
        id: 'u9l1', icon: '🍳', title: 'In the Kitchen', sub: 'Mutfak araçları, malzemeler, pişirme fiilleri', scene: 'kitchen',
        vocab: [['knife', 'bıçak', 'nayf', '🔪'], ['chopping board', 'kesme tahtası', 'çoping boord', '🪵'], ['pot', 'tencere', 'pot', '🍲'], ['frying pan', 'tava', 'fraying pen', '🍳'], ['oven', 'fırın', 'avın', '🔥'], ['spoon', 'kaşık', 'spuun', '🥄'], ['fork', 'çatal', 'foork', '🍴'], ['bowl', 'kâse', 'boul', '🥣'], ['plate', 'tabak', 'pleyt', '🍽'], ['chop', 'doğramak', 'çop', '🔪'], ['slice', 'dilimlemek', 'slays', '🍞'], ['peel', 'soymak', 'piil', '🥔'], ['boil', 'kaynatmak, haşlamak', 'boyl', '♨️'], ['fry', 'kızartmak', 'fray', '🍟'], ['bake', 'fırında pişirmek', 'beyk', '🥖'], ['mix', 'karıştırmak', 'miks', '🥄'], ['add', 'eklemek', 'ed', '➕'], ['onion', 'soğan', 'anyın', '🧅'], ['garlic', 'sarımsak', 'gaarlik', '🧄'], ['salt', 'tuz', 'solt', '🧂'], ['pepper', 'biber', 'pepır', '🌶'], ['flour', 'un', 'flauır', '🌾'], ['butter', 'tereyağı', 'batır', '🧈'], ['ingredients', 'malzemeler', 'ingriidiınts', '🧺']],
        sent: [['Chop the onions and fry them in butter.', 'Soğanları doğra ve tereyağında kızart.'], ['Boil the pasta for ten minutes.', 'Makarnayı on dakika haşla.'], ['Bake the bread at 200 degrees.', 'Ekmeği 200 derecede pişir.'], ['Add a little salt and pepper.', 'Biraz tuz ve biber ekle.']],
        summary: '<p>Tarif dili <b>emir kipi</b>dir: fiil başta, özne yok → <b>Chop</b> the onion. <b>Add</b> salt. Olumsuz: <b>Don’t</b> burn it! Sıralama: first, then, next, after that, finally.</p>',
        steps: [
          R('Aşçılık öğrencisinin İngilizcesi', `<p>Bölümün <b>Aşçılık</b> olduğu için bu ders sana özel: mutfakta en çok kullanılan kelimeler ve tarif dili.</p>`, [['Welcome to the kitchen!', 'Mutfağa hoş geldin!'], ['Wash your hands first.', 'Önce ellerini yıka.']], { scene: 'kitchen', cap: 'Tencere kaynıyor 🍲' }),
          WD([0, 1, 2, 3, 4, 5, 6, 7, 8]),
          MC('“frying pan” nedir?', ['tava', 'tencere', 'fırın']),
          WD([9, 10, 11, 12, 13, 14, 15, 16]),
          R('Tarif dili: emir kipi', `<div class="rule">Fiil (yalın) + nesne: <b>Chop</b> the onions. <b>Boil</b> the water.<br>Olumsuz: <b>Don’t</b> + fiil: Don’t add too much salt.</div>`, [['First, peel the potatoes.', 'Önce patatesleri soy.'], ['Then slice them.', 'Sonra dilimle.'], ['Fry them in hot oil.', 'Kızgın yağda kızart.'], ['Don’t burn them!', 'Yakma!'], ['Finally, add some salt.', 'Son olarak biraz tuz ekle.']]),
          WD([17, 18, 19, 20, 21, 22, 23]),
          M([['chop', 'doğramak'], ['peel', 'soymak'], ['boil', 'haşlamak'], ['bake', 'fırında pişirmek'], ['mix', 'karıştırmak']]),
          M([['onion', 'soğan'], ['garlic', 'sarımsak'], ['flour', 'un'], ['butter', 'tereyağı'], ['salt', 'tuz']]),
          LI('Slice the bread.', ['Ekmeği dilimle.', 'Ekmeği kızart.', 'Ekmeği fırına koy.']),
          F('___ the water and add the pasta.', 'Boil', '(kaynat)'),
          F('___ add too much sugar!', 'Don’t|Do not|Dont'),
          O('Soğanları doğra ve tereyağında kızart.', 'Chop the onions and fry them in butter.'),
          W('Makarnayı on dakika haşla.', 'Boil the pasta for ten minutes.|Boil the pasta for 10 minutes.'),
          W('Biraz tuz ve biber ekle.', 'Add some salt and pepper.|Add a little salt and pepper.|Add salt and pepper.'),
          W('Ekmeği 200 derecede pişir.', 'Bake the bread at 200 degrees.|Bake the bread at two hundred degrees.')
        ]
      },
      {
        id: 'u9l2', icon: '🍇', title: 'It is made…: The Passive', sub: 'Edilgen yapı (Local tours: “The grapes are pressed”)',
        vocab: [['is made', 'yapılır', 'iz meyd', '🛠'], ['are pressed', 'sıkılır, ezilir', 'aar prest', '🍇'], ['was built', 'inşa edildi', 'voz bilt', '🏛'], ['was opened', 'açıldı', 'voz oupınd', '🚪'], ['grape', 'üzüm', 'greyp', '🍇'], ['wine', 'şarap', 'vayn', '🍷'], ['olive oil', 'zeytinyağı', 'oliv oyl', '🫒'], ['serve', 'servis etmek', 'sörv', '🍽'], ['grow', 'yetiştirmek', 'grou', '🌱'], ['by hand', 'elle', 'bay hend', '✋'], ['century', 'yüzyıl', 'sençıri', '🏺'], ['visitor', 'ziyaretçi', 'vizitır', '🚶']],
        sent: [['The grapes are pressed in a special machine.', 'Üzümler özel bir makinede sıkılır.'], ['The site was opened to tourists in 1948.', 'Alan 1948’de turistlere açıldı.'], ['Çiğ köfte is made with bulgur and isot.', 'Çiğ köfte bulgur ve isotla yapılır.'], ['This mosque was built in the 16th century.', 'Bu cami 16. yüzyılda inşa edildi.']],
        summary: '<p>Edilgen = işi yapan değil, <b>işin kendisi</b> önemli. Present: <b>am/is/are + V3</b> (is made). Past: <b>was/were + V3</b> (was built). Yapan kişi gerekiyorsa: <b>by</b> … (by hand, by Mimar Sinan).</p>',
        steps: [
          R('İşi kim yaptı önemli değil', `<p>Rehberler ve tarifler çok sık edilgen yapı kullanır. Kitabın <i>Local tours</i> ünitesinde rehber, şarabın nasıl yapıldığını anlatıyor: “The grapes are picked… pressed… The juice is put into vats.”</p><div class="rule">Etken: They <b>make</b> çiğ köfte in Urfa.<br>Edilgen: Çiğ köfte <b>is made</b> in Urfa.</div><table class="t"><tr><th>Zaman</th><th>Yapı</th><th>Örnek</th></tr><tr><td>Present Simple</td><td>am/is/are + V3</td><td>Olive oil <b>is produced</b> in Ayvalık.</td></tr><tr><td>Past Simple</td><td>was/were + V3</td><td>The hotel <b>was built</b> in 1990.</td></tr></table>`, [['The grapes are picked by hand.', 'Üzümler elle toplanır.'], ['The juice is put into big tanks.', 'Meyve suyu büyük tanklara konur.'], ['The site was opened to tourists in 1948.', 'Alan 1948’de turistlere açıldı.']], { scene: 'book' }),
          WD(),
          MC('Coffee ___ in Brazil.', ['is grown', 'grows by', 'is grow'], '', { full: 'Coffee is grown in Brazil.' }),
          MC('The Süleymaniye Mosque ___ by Mimar Sinan.', ['was built', 'is building', 'built'], '', { full: 'The Süleymaniye Mosque was built by Mimar Sinan.' }),
          MC('Breakfast ___ from 7 to 10.', ['is served', 'serves', 'is serve'], '', { full: 'Breakfast is served from seven to ten.' }),
          F('Pizza ___ (bake) in a very hot oven.', 'is baked'),
          F('These rooms ___ (clean) every day.', 'are cleaned'),
          F('The restaurant ___ (open) in 2015.', 'was opened'),
          F('The museum was visited ___ 2 million people last year.', 'by'),
          O('Çiğ köfte bulgurla yapılır.', 'Çiğ köfte is made with bulgur.'),
          W('Kahvaltı yediden ona kadar servis edilir.', 'Breakfast is served from seven to ten.|Breakfast is served from 7 to 10.'),
          W('Bu otel 1990’da inşa edildi.', 'This hotel was built in 1990.'),
          W('Üzümler elle toplanır.', 'The grapes are picked by hand.|Grapes are picked by hand.')
        ]
      },
      {
        id: 'u9l3', icon: '🔮', title: 'Will', sub: 'Gelecek: tahmin, söz, anlık karar · will mi going to mu?', scene: 'tl_future',
        vocab: [['will', '-ecek (tahmin/söz/anlık karar)', 'vil', '🔮'], ['won’t', '-meyecek', 'vount', '🙅'], ['probably', 'muhtemelen', 'probıbli', '🤔'], ['I think', 'bence, sanırım', 'ay think', '💭'], ['promise', 'söz vermek', 'promis', '🤞'], ['future', 'gelecek', 'fyuuçır', '🔭'], ['in 30 years', '30 yıl içinde', 'in thörti yiırz', '🚀'], ['robot', 'robot', 'roubot', '🤖']],
        sent: [['I think it will rain tomorrow.', 'Sanırım yarın yağmur yağacak.'], ['I’ll help you with your bags.', 'Çantalarınıza yardım edeyim.'], ['I promise I won’t be late.', 'Söz veriyorum geç kalmayacağım.'], ['Robots will cook in restaurants in 30 years.', '30 yıl içinde robotlar restoranlarda yemek pişirecek.']],
        summary: '<p><b>will + fiil</b>: tahmin (I think it will…), söz (I promise I’ll…), o an verilen karar/teklif (I’ll get it!). Olumsuz: <b>won’t</b>. <b>going to</b>: önceden yapılmış plan. “Telefon çalıyor — I’ll answer it.” (anlık) / “I’m going to visit my aunt on Sunday.” (plan)</p>',
        steps: [
          R('will ne zaman?', `<table class="t"><tr><th>Kullanım</th><th>Örnek</th></tr><tr><td>🔮 Tahmin</td><td>I think robots <b>will</b> cook in the future.</td></tr><tr><td>🤞 Söz</td><td>I promise I <b>won’t</b> forget.</td></tr><tr><td>⚡ Anlık karar / teklif</td><td>The phone is ringing. — I<b>’ll</b> answer it!</td></tr></table><div class="rule">will + fiil (yalın), bütün öznelerle aynı. Kısaltma: I’ll, she’ll. Olumsuz: <b>won’t</b> (will not).</div><table class="t"><tr><th>will</th><th>going to</th></tr><tr><td>konuşurken verilen karar</td><td>önceden verilmiş karar, plan</td></tr><tr><td>A: We need bread. B: I’ll buy some.</td><td>I’m going to buy bread after work.</td></tr></table>`, [['I think it will rain tomorrow.', 'Sanırım yarın yağmur yağacak.'], ['I’ll carry your bag, madam.', 'Çantanızı taşıyayım hanımefendi.']], { scene: 'tl_future' }),
          WD(),
          MC('“Kapı çalıyor.” — “___ open it!”', ['I’ll', 'I’m going to', 'I'], 'Anlık karar → will.', { full: 'I’ll open it!' }),
          MC('Plan: “Haziranda Paris’e gideceğiz, biletleri aldık.”', ['We’re going to fly to Paris in June.', 'We’ll fly maybe to Paris.', 'We fly will to Paris.']),
          MC('I promise I ___ be late again.', ['won’t', 'don’t', 'am not going'], '', { full: 'I promise I won’t be late again.' }),
          F('I think people ___ (live) on Mars one day.', 'will live|’ll live'),
          F('Don’t worry. I ___ (help) you.', 'will help|’ll help'),
          F('It ___ (not) be expensive. Don’t worry.', 'won’t|will not|wont'),
          O('Sanırım yarın yağmur yağacak.', 'I think it will rain tomorrow.'),
          W('Çantanızı taşıyayım.', 'I will carry your bag.|I’ll carry your bag.|I’ll carry your bags.|I will carry your bags.'),
          W('Söz veriyorum, geç kalmayacağım.', 'I promise I won’t be late.|I promise I will not be late.|I promise, I won’t be late.'),
          W('Bence sınavı geçeceksin.', 'I think you will pass the exam.|I think you’ll pass the exam.')
        ]
      },
      {
        id: 'u9l4', icon: '🎯', title: 'Grand Review: All Tenses', sub: 'Büyük tekrar: bütün zamanlar karışık',
        vocab: [['every day', 'her gün', 'evri dey', '🔁'], ['right now', 'tam şu an', 'rayt nau', '⏺'], ['last year', 'geçen yıl', 'laast yiır', '⏪'], ['so far', 'şimdiye kadar', 'sou faar', '📈'], ['by then', 'o zamana kadar', 'bay den', '⌛'], ['next week', 'gelecek hafta', 'nekst viik', '⏩']],
        sent: [['She works in a hotel. Right now she is talking to a guest.', 'Bir otelde çalışır. Şu an bir misafirle konuşuyor.'], ['Last year she worked in Bodrum.', 'Geçen yıl Bodrum’da çalıştı.'], ['She has worked in tourism since 2020.', '2020’den beri turizmde çalışıyor.'], ['Before that, she had studied cookery.', 'Ondan önce aşçılık okumuştu.'], ['Next year she is going to open a café.', 'Gelecek yıl bir kafe açacak.']],
        summary: '<p>Zamanı seçmek için <b>zaman ifadesine</b> bak: every day → Simple · now → Continuous · yesterday/last/ago → Past · ever/never/just/yet/for/since → Present Perfect · before (geçmişte) → Past Perfect · tomorrow/next → will / going to.</p>',
        steps: [
          R('İpucu: zaman ifadeleri', `<table class="t"><tr><th>Zaman ifadesi</th><th>Zaman</th><th>Yapı</th></tr><tr><td>every day, usually, always</td><td>Present Simple</td><td>V1 / V1+s</td></tr><tr><td>now, at the moment, Look!</td><td>Present Continuous</td><td>am/is/are + V-ing</td></tr><tr><td>yesterday, last…, …ago, in 2019</td><td>Past Simple</td><td>V2</td></tr><tr><td>ever, never, just, already, yet, for, since</td><td>Present Perfect</td><td>have/has + V3</td></tr><tr><td>before / when (iki geçmiş olay)</td><td>Past Perfect</td><td>had + V3</td></tr><tr><td>tomorrow, next…, I think…</td><td>will / going to</td><td>will + V1 / am going to + V1</td></tr></table>`, null, { scene: 'tl_perfect', cap: 'Zaman çizgisi' }),
          WD(),
          R('Bir hayat, altı zaman', ``, [['She works in a hotel.', 'Bir otelde çalışıyor (genel).'], ['Right now she is talking to a guest.', 'Şu an bir misafirle konuşuyor.'], ['Last year she worked in Bodrum.', 'Geçen yıl Bodrum’da çalıştı.'], ['She has worked in tourism since 2020.', '2020’den beri turizmde çalışıyor.'], ['Before that, she had studied cookery.', 'Ondan önce aşçılık okumuştu.'], ['Next year she is going to open a café.', 'Gelecek yıl kafe açacak.']]),
          MC('Look! The chef ___ a cake.', ['is making', 'makes', 'has made']),
          MC('I ___ to Italy last summer.', ['went', 'have gone', 'go']),
          MC('She ___ here since 2021.', ['has worked', 'works', 'worked']),
          MC('Water ___ at 100 °C.', ['boils', 'is boiling', 'boiled']),
          MC('When I arrived, they ___ dinner.', ['had already eaten', 'have already eaten', 'already eat']),
          MC('We ___ visit Paris next month. We’ve booked the hotel.', ['are going to', 'will maybe', 'went to']),
          F('He usually ___ (drink) tea in the morning.', 'drinks'),
          F('I ___ (never / see) the sea.', 'have never seen|’ve never seen|ve never seen'),
          F('They ___ (not / come) to the party yesterday.', 'didn’t come|did not come|didnt come'),
          F('Be quiet! The baby ___ (sleep).', 'is sleeping|’s sleeping'),
          F('She said that she ___ (lose) her key.', 'had lost|’d lost'),
          F('I think it ___ (snow) tomorrow.', 'will snow|’ll snow'),
          W('Her gün kahvaltı yaparım ama bugün yapmadım.', 'I have breakfast every day, but today I didn’t.|I have breakfast every day but I didn’t have breakfast today.|I have breakfast every day, but I haven’t had breakfast today.|I eat breakfast every day, but today I didn’t.'),
          W('Şu an ders çalışıyorum.', 'I am studying now.|I am studying at the moment.|I’m studying now.'),
          W('Hiç Göbeklitepe’yi ziyaret ettin mi?', 'Have you ever visited Göbeklitepe?|Have you ever been to Göbeklitepe?'),
          W('Geçen yıl bir otelde çalıştım.', 'I worked in a hotel last year.|Last year I worked in a hotel.|I worked at a hotel last year.')
        ]
      },
      {
        id: 'u9l5', icon: '📝', title: 'Exam Strategies', sub: 'Klasik sınavda puan toplama taktikleri', scene: 'book',
        vocab: [['translate', 'çevirmek', 'trenzleyt', '🔁'], ['answer', 'cevap; cevaplamak', 'aansır', '✍️'], ['question', 'soru', 'kuesçın', '❓'], ['paragraph', 'paragraf', 'perıgraaf', '📄'], ['sentence', 'cümle', 'sentıns', '📝'], ['correct', 'doğru', 'kırekt', '✅'], ['mistake', 'hata', 'misteyk', '❌'], ['check', 'kontrol etmek', 'çek', '🔍']],
        sent: [['Read the questions carefully.', 'Soruları dikkatlice oku.'], ['Write full sentences.', 'Tam cümleler yaz.'], ['Check your answers at the end.', 'Sonunda cevaplarını kontrol et.']],
        summary: '<p>✔ Soruyu Türkçeye çevirip anla ✔ Zaman ifadesini bul ✔ Özne-fiil uyumu (he/she/it → -s) ✔ Cevabı tam cümleyle, sorunun zamanında yaz ✔ Bilmediğin kelime için basit eşanlamlı kullan ✔ Boş bırakma: yarım cevap da puan alır ✔ Sonda büyük harf, nokta, -s, -ed kontrolü.</p>',
        steps: [
          R('Klasik sınav nasıl çalışılır?', `<p>Klasik sınavda şık yok; <b>kendin yazacaksın</b>. Bu yüzden bu uygulamada çok yazma alıştırması var. Sınav günü için altın kurallar:</p><div class="rule">1. Önce bütün soruları oku, en kolaydan başla.<br>2. Her cümlede <b>zaman ifadesini</b> bul (yesterday? since? now?).<br>3. <b>Özne–fiil uyumu</b>: he/she/it → works, has, does.<br>4. Soruda kullanılan zaman = cevaptaki zaman.<br>5. Bilmediğin kelimeyi basitleştir: “mükemmel” → <i>very good</i>.<br>6. Asla boş bırakma — yarım cümle de puan alır.<br>7. Son 5 dakika: büyük harf, nokta, -s, -ed, V3 kontrolü.</div>`, [['Read the questions carefully.', 'Soruları dikkatlice oku.'], ['Check your answers at the end.', 'Sonunda cevaplarını kontrol et.']], { scene: 'book' }),
          WD(),
          R('En sık yapılan 6 hata', `<table class="t"><tr><th>Yanlış ✗</th><th>Doğru ✓</th></tr><tr><td>She work in a hotel.</td><td>She work<b>s</b> in a hotel.</td></tr><tr><td>He doesn’t works.</td><td>He doesn’t <b>work</b>.</td></tr><tr><td>Did you went?</td><td>Did you <b>go</b>?</td></tr><tr><td>I have seen him yesterday.</td><td>I <b>saw</b> him yesterday.</td></tr><tr><td>I am living here for 5 years.</td><td>I <b>have lived</b> here for 5 years.</td></tr><tr><td>I am agree.</td><td>I agree.</td></tr></table>`),
          MC('Hatalı cümleyi bul:', ['She don’t like fish.', 'She doesn’t like fish.', 'They don’t like fish.'], 'she → doesn’t.'),
          MC('Hatalı cümleyi bul:', ['I have visited Rome in 2019.', 'I visited Rome in 2019.', 'I have visited Rome twice.'], 'in 2019 → Past Simple.'),
          MC('Hatalı cümleyi bul:', ['Did she called you?', 'Did she call you?', 'She called you.'], 'did → fiil yalın.'),
          MC('Soru: “What does Ali do?” En iyi cevap:', ['He is a chef.', 'He do chef.', 'Chef.']),
          F('Correct the mistake: “He go to school by bus.” → He ___ to school by bus.', 'goes'),
          F('Correct the mistake: “I am agree with you.” → I ___ with you.', 'agree'),
          W('Soru: Where did you go last summer? (Kendi cevabını tam cümleyle yaz; örn. Antalya)', 'I went to Antalya last summer.|Last summer I went to Antalya.|I went to Antalya.', 'I went to …'),
          W('Soru: How long have you studied English? (örn. iki yıl)', 'I have studied English for two years.|I’ve studied English for two years.|I have been studying English for two years.', 'I have studied English for …'),
          W('Soru: What are you doing now? (örn. ders çalışmak)', 'I am studying English now.|I am studying now.|I’m studying English now.|I am studying.', 'I am …ing'),
          O('Soruları dikkatlice oku.', 'Read the questions carefully.')
        ]
      }
    ]
  });
})();
