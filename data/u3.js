// Ünite 3 — Present Simple & Present Continuous (kitap: People in tourism; EnglishClub: Present Simple)
(function () {
  const { R, WD, MC, LI, F, O, M, W, unit } = H;
  unit({
    id: 'u3', num: 'III', title: 'Present Simple & Continuous', tr: 'Geniş zaman ve şimdiki zaman · People in tourism', icon: '☀️',
    open: [
      { q: 'Describe your daily routine. Write 5–6 sentences. Use: always, usually, often, sometimes, never.', tr: 'Günlük rutinini anlat (5–6 cümle), sıklık zarfları kullan.', model: 'I usually get up at seven o’clock. I always have breakfast with my family. I go to university by bus. I have lessons from nine to three. I sometimes cook dinner in the evening. I never go to bed late.', tips: 'Sıklık zarfı fiilden önce: I usually get up… / to be’den sonra: I am always tired.' },
      { q: 'Write about a person who works in tourism: name, job, where he/she works, what he/she does every day, and what he/she is doing now.', tr: 'Turizmde çalışan birini anlat: adı, mesleği, nerede çalıştığı, her gün ne yaptığı, şu an ne yaptığı.', model: 'Selin is a tour guide. She works in Istanbul. She speaks English and German. Every day she meets tourists and shows them the city. She usually takes them to Topkapı Palace. At the moment she is having lunch with a group from Germany.', tips: 'Her gün: Present Simple (works, speaks). Şu an: Present Continuous (is having).' },
      { q: 'Answer: What does a chef do? Write 4 sentences.', tr: 'Bir şef ne yapar? 4 cümle yaz.', model: 'A chef works in a kitchen. He or she plans the menu. A chef cooks meals and checks the food. A chef also manages the other cooks.', tips: 'He/she/it ile fiile -s: works, plans, cooks, checks.' }
    ],
    lessons: [
      {
        id: 'u3l1', icon: '☀️', title: 'Present Simple (+)', sub: 'Geniş zaman: alışkanlıklar ve gerçekler', scene: 'tl_simple',
        vocab: [['work', 'çalışmak', 'vörk', '💼', 'I work in a hotel.'], ['live', 'yaşamak, oturmak', 'liv', '🏡', 'She lives in Urfa.'], ['get up', 'kalkmak (yataktan)', 'get ap', '⏰'], ['go', 'gitmek', 'gou', '🚶'], ['watch', 'izlemek', 'voç', '📺'], ['cook', 'yemek pişirmek', 'kuk', '🍳'], ['study', 'ders çalışmak', 'stadi', '📚'], ['speak', 'konuşmak', 'spiik', '🗣'], ['every day', 'her gün', 'evri dey', '🔁'], ['tourist', 'turist', 'tuırist', '📸'], ['travel agency', 'seyahat acentesi', 'trevıl eycınsi', '🏢'], ['customer', 'müşteri', 'kastımır', '🧑‍💼']],
        sent: [['She works in a travel agency.', 'O bir seyahat acentesinde çalışır.'], ['I get up at seven every day.', 'Her gün yedide kalkarım.'], ['The Moon goes round the Earth.', 'Ay Dünya’nın etrafında döner.'], ['He speaks three languages.', 'O üç dil konuşur.']],
        summary: '<p><b>Present Simple</b> = Türkçedeki geniş zaman (-r, -ir). Alışkanlık, rutin, gerçek: I work, you work, we work, they work · <b>he/she/it works</b> (fiile <b>-s</b>!). Yazım: go→go<b>es</b>, watch→watch<b>es</b>, study→stud<b>ies</b>, have→<b>has</b>.</p>',
        steps: [
          R('Ne zaman kullanılır?', `<p><b>Present Simple</b>, Türkçedeki <b>geniş zaman</b>dır (çalış<b>ır</b>ım, kalk<b>ar</b>ım). Şunlar için kullanılır:</p><table class="t"><tr><th>Kullanım</th><th>Örnek</th></tr><tr><td>🔁 Alışkanlık / rutin</td><td>I <b>get up</b> at seven every day.</td></tr><tr><td>🌍 Genel gerçek</td><td>Water <b>boils</b> at 100 degrees.</td></tr><tr><td>💼 Kalıcı durum</td><td>She <b>works</b> in a travel agency.</td></tr><tr><td>🚆 Tarife / program</td><td>The train <b>leaves</b> at 13.30.</td></tr></table>`, [['I live in Şanlıurfa.', 'Şanlıurfa’da yaşarım/yaşıyorum.'], ['Water boils at 100 degrees.', 'Su 100 derecede kaynar.']], { scene: 'tl_simple', cap: 'Zaman çizgisi: her gün tekrar eden noktalar' }),
          WD(),
          R('Altın kural: he / she / it → fiil + s', `<table class="t"><tr><th>Özne</th><th>Fiil</th></tr><tr><td>I / you / we / they</td><td><b>work</b></td></tr><tr><td>he / she / it</td><td><b>works</b> ✱</td></tr></table><div class="rule">Yazım kuralları (3. tekil şahıs):<br>• Çoğu fiil: <b>+s</b> → works, lives, cooks<br>• -s, -sh, -ch, -x, -o ile bitenler: <b>+es</b> → watches, washes, goes, does<br>• sessiz + y: <b>y → ies</b> → study → studies (ama play → plays)<br>• Düzensiz: have → <b>has</b></div><div class="warn">Sınavda en çok kaybedilen puan: <s>She work</s> ✗ → She work<b>s</b> ✓</div>`, [['He watches TV in the evening.', 'Akşamları televizyon izler.'], ['She studies English.', 'İngilizce çalışır.'], ['My father has a restaurant.', 'Babamın bir restoranı var.']]),
          MC('She ___ in a hotel.', ['works', 'work', 'working'], 'she → fiil + s.', { full: 'She works in a hotel.' }),
          MC('They ___ in London.', ['live', 'lives', 'living'], 'they → fiil yalın.', { full: 'They live in London.' }),
          MC('He ___ TV every evening.', ['watches', 'watchs', 'watch'], '-ch ile biten fiil → +es.', { full: 'He watches TV every evening.' }),
          MC('My sister ___ cookery.', ['studies', 'studys', 'study'], 'sessiz + y → ies.', { full: 'My sister studies cookery.' }),
          F('Manuel ___ (speak) English and a little French.', 'speaks', '(speak)', 'Manuel İngilizce ve biraz Fransızca konuşur.'),
          F('I ___ (get up) at seven every day.', 'get up', '(get up)'),
          F('The train ___ (leave) at 9.15.', 'leaves', '(leave)'),
          F('She ___ (go) to work by bus.', 'goes', '(go)'),
          F('Our hotel ___ (have) a big restaurant.', 'has', '(have)'),
          M([['work', 'çalışmak'], ['live', 'yaşamak'], ['speak', 'konuşmak'], ['customer', 'müşteri'], ['every day', 'her gün']]),
          O('O bir seyahat acentesinde çalışır.', 'She works in a travel agency.', '', ['He works in a travel agency.']),
          W('Her gün saat yedide kalkarım.', 'I get up at seven every day.|I get up at 7 every day.|Every day I get up at seven.|I get up at seven o’clock every day.'),
          W('O (kadın) üç dil konuşur.', 'She speaks three languages.'),
          W('Babam bir restoranda çalışır.', 'My father works in a restaurant.')
        ]
      },
      {
        id: 'u3l2', icon: '🔁', title: 'Always, Usually, Never', sub: 'Sıklık zarfları ve zaman ifadeleri',
        vocab: [['always', 'her zaman', 'olveyz', '💯'], ['usually', 'genellikle', 'yujuıli', '🔵'], ['often', 'sık sık', 'ofın', '🟢'], ['sometimes', 'bazen', 'samtaymz', '🟡'], ['rarely', 'nadiren', 'reırli', '🟠'], ['never', 'asla, hiç', 'nevır', '⛔'], ['once a week', 'haftada bir', 'vans ı viik', '1️⃣'], ['twice a day', 'günde iki kez', 'tvays ı dey', '2️⃣'], ['at the weekend', 'hafta sonu', 'et dı viikend', '🎉'], ['package holiday', 'paket tur tatili', 'pekic holidey', '🧳', 'They usually come on package holidays.']],
        sent: [['They usually come on package holidays.', 'Genellikle paket turla gelirler.'], ['I never eat breakfast.', 'Hiç kahvaltı yapmam.'], ['She is always happy.', 'O her zaman mutludur.'], ['We go to the cinema once a month.', 'Ayda bir sinemaya gideriz.']],
        summary: '<p>always %100 → usually → often → sometimes → rarely → never %0. Yeri: <b>fiilden önce</b> (I <b>usually</b> get up…), ama <b>to be’den sonra</b> (She is <b>always</b> late). every day / once a week / at the weekend genelde cümle sonunda.</p>',
        steps: [
          R('Ne sıklıkla?', `<table class="t"><tr><th>Zarf</th><th>Anlam</th><th>Sıklık</th></tr><tr><td>always</td><td>her zaman</td><td>██████████ %100</td></tr><tr><td>usually</td><td>genellikle</td><td>████████░░ %80</td></tr><tr><td>often</td><td>sık sık</td><td>██████░░░░ %60</td></tr><tr><td>sometimes</td><td>bazen</td><td>████░░░░░░ %40</td></tr><tr><td>rarely</td><td>nadiren</td><td>██░░░░░░░░ %10</td></tr><tr><td>never</td><td>asla</td><td>░░░░░░░░░░ %0</td></tr></table>`),
          WD(),
          R('Cümledeki yeri', `<div class="rule">1) Normal fiilden <b>önce</b>: I <b>always</b> drink tea.<br>2) <b>am/is/are</b>’dan <b>sonra</b>: He is <b>never</b> late.</div><p>Uzun zaman ifadeleri genelde <b>sonda</b>: every day, every morning, once a week, twice a year, at the weekend.</p><div class="warn"><b>never</b> zaten olumsuzdur; tekrar not eklenmez: <s>I don’t never eat meat</s> ✗ → I <b>never</b> eat meat ✓</div>`, [['I always drink tea in the morning.', 'Sabahları her zaman çay içerim.'], ['He is never late.', 'O asla geç kalmaz.'], ['We visit our grandparents once a week.', 'Haftada bir büyükanne ve büyükbabamızı ziyaret ederiz.']]),
          MC('Hangisi doğru?', ['I usually get up at 7.', 'I get usually up at 7.', 'Usually I get up usually at 7.'], '', { full: 'I usually get up at seven.' }),
          MC('Hangisi doğru?', ['She is always kind.', 'She always is kind.', 'Always she kind is.'], 'to be’den sonra.', { full: 'She is always kind.' }),
          MC('“Nadiren” hangisi?', ['rarely', 'often', 'usually']),
          F('I ___ eat meat. I am vegetarian.', 'never', '(%0)', 'Asla et yemem. Vejetaryenim.'),
          F('We go to the gym twice a ___.', 'week|day|month', '', 'Haftada iki kez spor salonuna gideriz.'),
          O('Genellikle paket turla gelirler.', 'They usually come on package holidays.'),
          O('O asla geç kalmaz.', 'He is never late.', '', ['She is never late.']),
          M([['always', 'her zaman'], ['usually', 'genellikle'], ['often', 'sık sık'], ['sometimes', 'bazen'], ['never', 'asla']]),
          W('Bazen akşam yemeği pişiririm.', 'I sometimes cook dinner.|Sometimes I cook dinner.|I sometimes cook dinner in the evening.'),
          W('O (kadın) her zaman mutludur.', 'She is always happy.'),
          W('Hafta sonu genellikle ailemi ziyaret ederim.', 'I usually visit my family at the weekend.|At the weekend I usually visit my family.|I usually visit my family at weekends.')
        ]
      },
      {
        id: 'u3l3', icon: '🤔', title: 'Do you…? I don’t…', sub: 'Geniş zaman: olumsuz ve soru (do / does)',
        vocab: [['do', 'yardımcı fiil (I/you/we/they)', 'duu', '🔧'], ['does', 'yardımcı fiil (he/she/it)', 'daz', '🔩'], ['don’t', 'yapmaz (I/you/we/they)', 'dount', '🚫'], ['doesn’t', 'yapmaz (he/she/it)', 'dazınt', '⛔'], ['like', 'sevmek, hoşlanmak', 'layk', '❤️'], ['drink', 'içmek', 'drink', '🥤'], ['eat', 'yemek', 'iit', '🍽'], ['smoke', 'sigara içmek', 'smouk', '🚬'], ['know', 'bilmek', 'nou', '🧠'], ['understand', 'anlamak', 'andırstend', '💡']],
        sent: [['Do you work in an office? — No, I don’t.', 'Bir ofiste mi çalışıyorsun? — Hayır.'], ['She doesn’t drive to work.', 'O işe arabayla gitmez.'], ['What does she do?', 'O ne iş yapar?'], ['Where does he live?', 'O nerede yaşar?']],
        summary: '<p>Olumsuz: I/you/we/they <b>don’t</b> + fiil · he/she/it <b>doesn’t</b> + fiil (fiile -s <u>eklenmez</u>!). Soru: <b>Do</b> you work…? / <b>Does</b> she work…? — Yes, I do. / No, she doesn’t.</p>',
        steps: [
          R('Olumsuz: don’t / doesn’t', `<div class="rule">I / you / we / they + <b>don’t</b> (do not) + fiil<br>he / she / it + <b>doesn’t</b> (does not) + fiil</div><div class="warn">does zaten -s’yi taşıyor; fiil yalın kalır:<br><s>She doesn’t works</s> ✗ → She doesn’t <b>work</b> ✓</div>`, [['I don’t drink coffee.', 'Kahve içmem.'], ['He doesn’t smoke.', 'O sigara içmez.'], ['They don’t work at the weekend.', 'Hafta sonu çalışmazlar.']], { k: 'EnglishClub: Present Simple' }),
          WD(),
          R('Soru: Do / Does başa', `<div class="rule"><b>Do</b> + I/you/we/they + fiil …?<br><b>Does</b> + he/she/it + fiil …?</div><table class="t"><tr><th>Soru</th><th>Kısa cevap</th></tr><tr><td>Do you like fish?</td><td>Yes, I do. / No, I don’t.</td></tr><tr><td>Does she speak Spanish?</td><td>Yes, she does. / No, she doesn’t.</td></tr></table><p>Soru kelimesiyle: <b>Where do</b> you live? · <b>What does</b> she do? (ne iş yapar)</p><div class="tip"><b>to be</b> cümlelerinde do/does kullanılmaz! <s>Do you are tired?</s> ✗ → <b>Are you</b> tired? ✓</div>`, [['Do you work in an office? — No, I don’t.', 'Ofiste mi çalışıyorsun? — Hayır.'], ['Does she enjoy her job? — Yes, she does.', 'İşinden hoşlanıyor mu? — Evet.'], ['What time does the museum open?', 'Müze saat kaçta açılır?']]),
          MC('She ___ eat meat.', ['doesn’t', 'don’t', 'isn’t'], '', { full: 'She doesn’t eat meat.' }),
          MC('___ you speak English?', ['Do', 'Does', 'Are'], '', { full: 'Do you speak English?' }),
          MC('Hangisi doğru?', ['He doesn’t work on Sundays.', 'He doesn’t works on Sundays.', 'He don’t work on Sundays.']),
          MC('Does he like his job? — Yes, he ___.', ['does', 'do', 'is'], '', { full: 'Yes, he does.' }),
          F('Where ___ your sister live?', 'does'),
          F('I ___ (not / understand). Can you repeat, please?', 'don’t understand|do not understand|dont understand'),
          F('What ___ you do? — I’m a student.', 'do'),
          F('Paola ___ (not / work) in an office.', 'doesn’t work|does not work|doesnt work'),
          O('O ne iş yapar?', 'What does she do?', '', ['What does he do?']),
          O('Balık sever misin?', 'Do you like fish?'),
          W('Kahve içmem.', 'I don’t drink coffee.|I do not drink coffee.'),
          W('O (erkek) hafta sonu çalışmaz.', 'He doesn’t work at the weekend.|He does not work at the weekend.|He doesn’t work at weekends.|He doesn’t work on weekends.'),
          W('Müze saat kaçta açılır?', 'What time does the museum open?|When does the museum open?')
        ]
      },
      {
        id: 'u3l4', icon: '🏄', title: 'Present Continuous', sub: 'Şimdiki zaman: am / is / are + -ing', scene: 'tl_cont',
        vocab: [['now', 'şimdi', 'nau', '⏺'], ['at the moment', 'şu anda', 'et dı moumınt', '⏱'], ['look!', 'bak!', 'luk', '👀'], ['listen!', 'dinle!', 'lisın', '👂'], ['wait', 'beklemek', 'veyt', '⏳'], ['sit', 'oturmak', 'sit', '🪑'], ['run', 'koşmak', 'ran', '🏃'], ['make', 'yapmak', 'meyk', '🛠'], ['write', 'yazmak', 'rayt', '✍️'], ['enjoy', 'keyif almak', 'encoy', '😊', 'I’m enjoying the job at the moment.'], ['learn', 'öğrenmek', 'lörn', '📖'], ['this week', 'bu hafta', 'dis viik', '🗓']],
        sent: [['I’m enjoying the job at the moment.', 'Şu anda işimden keyif alıyorum.'], ['Look! It’s raining.', 'Bak! Yağmur yağıyor.'], ['They are waiting for the bus.', 'Otobüsü bekliyorlar.'], ['What are you doing? — I’m cooking.', 'Ne yapıyorsun? — Yemek pişiriyorum.']],
        summary: '<p>Şimdiki zaman = <b>am/is/are + fiil-ing</b>. Şu an olanlar ve geçici durumlar. Yazım: make→making (e düşer), sit→sitting, run→running (tek sesli+tek sessiz → çift), lie→lying. Olumsuz: I’m not working. Soru: Are you working?</p>',
        steps: [
          R('Şu anda ne oluyor?', `<p>Türkçedeki <b>-yor</b> eki: pişir<b>iyor</b>um, bekl<b>iyor</b>lar. İngilizcede:</p><div class="rule">Özne + <b>am / is / are</b> + fiil<b>-ing</b></div><table class="t"><tr><th>Olumlu</th><th>Olumsuz</th><th>Soru</th></tr><tr><td>I am cooking.</td><td>I’m not cooking.</td><td>Am I cooking?</td></tr><tr><td>She is working.</td><td>She isn’t working.</td><td>Is she working?</td></tr><tr><td>They are waiting.</td><td>They aren’t waiting.</td><td>Are they waiting?</td></tr></table><p>Kullanım: <b>şu an</b> olan (now, at the moment, Look!) ve <b>geçici</b> durumlar (this week, these days).</p>`, [['I’m cooking dinner now.', 'Şimdi akşam yemeği pişiriyorum.'], ['She’s learning Italian this year.', 'Bu yıl İtalyanca öğreniyor.']], { scene: 'tl_cont', cap: 'Şimdi süren eylem' }),
          WD(),
          R('-ing yazım kuralları', `<table class="t"><tr><th>Kural</th><th>Örnek</th></tr><tr><td>Çoğu fiil: <b>+ing</b></td><td>work → working, cook → cooking</td></tr><tr><td>Sonu -e: <b>e düşer</b></td><td>make → making, write → writing</td></tr><tr><td>Tek hece, sesli+sessiz: <b>son harf çift</b></td><td>sit → sitting, run → running, swim → swimming</td></tr><tr><td>-ie: <b>→ ying</b></td><td>lie → lying, die → dying</td></tr></table>`),
          MC('Look! The children ___ in the pool.', ['are swimming', 'swim', 'is swimming'], '', { full: 'Look! The children are swimming in the pool.' }),
          MC('“make” fiilinin -ing hâli?', ['making', 'makeing', 'makking']),
          MC('“sit” fiilinin -ing hâli?', ['sitting', 'siting', 'sitteing']),
          F('I ___ (wait) for the bus at the moment.', 'am waiting|’m waiting|m waiting', '(wait)'),
          F('She ___ (write) an email now.', 'is writing|’s writing', '(write)'),
          F('We ___ (not / watch) TV. We’re studying.', 'are not watching|aren’t watching|arent watching'),
          F('What ___ you doing? — I’m cooking.', 'are'),
          LI('They are having lunch.', ['Öğle yemeği yiyorlar.', 'Öğle yemeği yerler.', 'Öğle yemeği yediler.']),
          O('Ne yapıyorsun?', 'What are you doing?'),
          O('Otobüsü bekliyorlar.', 'They are waiting for the bus.'),
          W('Şu anda yemek pişiriyorum.', 'I am cooking at the moment.|I am cooking now.|At the moment I am cooking.'),
          W('Bak! Yağmur yağıyor.', 'Look! It is raining.|Look, it is raining.'),
          W('O (kadın) şu an çalışmıyor.', 'She is not working at the moment.|She is not working now.|She isn’t working at the moment.')
        ]
      },
      {
        id: 'u3l5', icon: '⚖️', title: 'Simple or Continuous?', sub: 'İki şimdiki zamanı ayırt et (People in tourism)',
        vocab: [['want', 'istemek', 'vont', '🎯'], ['need', 'ihtiyaç duymak', 'niid', '🙏'], ['believe', 'inanmak', 'biliiv', '✨'], ['belong to', 'ait olmak', 'bilong tu', '🏷'], ['remember', 'hatırlamak', 'rimembır', '💭'], ['love', 'sevmek', 'lav', '💗'], ['hate', 'nefret etmek', 'heyt', '💢'], ['instructor', 'eğitmen', 'instraktır', '🏄'], ['beginner', 'acemi, yeni başlayan', 'biginır', '🌱'], ['abroad', 'yurt dışında', 'ıbrood', '🌍']],
        sent: [['I usually work in the office, but this week I’m working at the airport.', 'Genelde ofiste çalışırım ama bu hafta havaalanında çalışıyorum.'], ['I want a coffee.', 'Bir kahve istiyorum.'], ['She teaches beginners. At the moment she is teaching them about safety.', 'Yeni başlayanlara ders verir. Şu an onlara güvenliği anlatıyor.']],
        summary: '<p><b>Simple</b> = her zaman / genelde / gerçek (every day, usually). <b>Continuous</b> = şu an / geçici (now, at the moment, this week). Durum fiilleri (<b>want, need, like, love, know, understand, believe, belong</b>) genelde -ing almaz: I <b>want</b> a coffee (<s>I’m wanting</s>).</p>',
        steps: [
          R('İkisini yan yana koy', `<table class="t"><tr><th>Present Simple</th><th>Present Continuous</th></tr><tr><td>Genel, kalıcı, alışkanlık</td><td>Şu an, geçici</td></tr><tr><td>every day, usually, often, never</td><td>now, at the moment, today, this week</td></tr><tr><td>She <b>works</b> in an office.</td><td>Today she <b>is working</b> at home.</td></tr><tr><td>I <b>teach</b> windsurfing.</td><td>At the moment I<b>’m teaching</b> beginners.</td></tr></table><p>Kitabın 1. ünitesindeki rüzgâr sörfü eğitmeni de böyle konuşur: “Her yaz turistlere ders veririm (simple); <b>şu sıralar</b> yeni başlayanlara güvenliği anlatıyorum (continuous).”</p>`, [['I usually work in the office, but this week I’m working at the airport.', 'Genelde ofiste çalışırım ama bu hafta havaalanında çalışıyorum.']]),
          WD(),
          R('Durum fiilleri: -ing almayanlar', `<p>Bazı fiiller hareket değil <b>durum</b> anlatır. Bunlar şu an için bile genelde <b>Simple</b> kalır:</p><div class="rule">want, need, like, love, hate, know, understand, believe, remember, belong to, seem</div>`, [['I want a coffee now.', 'Şimdi bir kahve istiyorum.'], ['Do you understand me?', 'Beni anlıyor musun?'], ['This bag belongs to me.', 'Bu çanta bana ait.']], { k: 'EnglishClub: stative verbs' }),
          MC('I ___ to work every day.', ['go', 'am going', 'goes'], 'every day → Simple.', { full: 'I go to work every day.' }),
          MC('Shh! The baby ___.', ['is sleeping', 'sleeps', 'sleep'], 'Şu an oluyor → Continuous.', { full: 'The baby is sleeping.' }),
          MC('I ___ a glass of water, please.', ['need', 'am needing', 'needing'], 'need durum fiili.', { full: 'I need a glass of water, please.' }),
          MC('She usually ___ tea, but today she ___ coffee.', ['drinks / is drinking', 'is drinking / drinks', 'drink / drinking']),
          F('Water ___ (boil) at 100 °C.', 'boils', 'genel gerçek'),
          F('Listen! Somebody ___ (sing).', 'is singing|’s singing', 'şu an'),
          F('I ___ (not / know) his name.', 'don’t know|do not know|dont know', 'durum fiili'),
          F('This week we ___ (stay) in a hotel.', 'are staying|’re staying', 'geçici'),
          F('Manuel ___ (work) at Malaga airport.', 'works', 'kalıcı iş'),
          O('Şu anda işimden keyif alıyorum.', 'I am enjoying the job at the moment.'),
          W('Genelde otobüsle giderim ama bugün yürüyorum.', 'I usually go by bus, but today I am walking.|I usually go by bus but today I am walking.'),
          W('Seni anlıyorum.', 'I understand you.'),
          W('O (kadın) her yaz turistlere rehberlik yapar.', 'She guides tourists every summer.|She is a tour guide every summer.|Every summer she guides tourists.|She works as a tour guide every summer.')
        ]
      },
      {
        id: 'u3l6', icon: '📖', title: 'Reading: People in Tourism', sub: 'Okuma — anlama — yazma',
        vocab: [['agency', 'ajans, acente', 'eycınsi', '🏢'], ['business', 'iş (ticari)', 'biznıs', '💼'], ['arrange', 'düzenlemek, ayarlamak', 'ıreync', '🗂'], ['booking', 'rezervasyon', 'buking', '📒'], ['foreign', 'yabancı', 'forın', '🌐'], ['interesting', 'ilginç', 'intrısting', '✨'], ['cheap', 'ucuz', 'çiip', '💸'], ['in summer', 'yazın', 'in samır', '🏖'], ['group', 'grup', 'gruup', '👥'], ['advice', 'tavsiye (sayılamaz)', 'ıdvays', '💬']],
        sent: [['She arranges flights and hotel bookings for business customers.', 'İş müşterileri için uçuş ve otel rezervasyonlarını ayarlar.'], ['The best thing about this job is the cheap holidays.', 'Bu işin en güzel yanı ucuz tatiller.']],
        summary: '<p>Okuma parçalarında: önce soruları oku, sonra metinde cevabı ara. Cevabı <b>tam cümleyle</b> ve <b>sorunun zamanıyla</b> yaz: “Where does she work?” → “She <b>works</b> in a travel agency.”</p>',
        steps: [
          R('Okuma parçası', `<p>Önce parçayı sesli oku. Her cümleye dokunup dinleyebilirsin.</p>`, [['Selin works in a large travel agency in Istanbul.', 'Selin İstanbul’da büyük bir seyahat acentesinde çalışıyor.'], ['English is her first foreign language.', 'İngilizce onun ilk yabancı dili.'], ['She usually deals with business customers.', 'Genellikle iş müşterileriyle ilgilenir.'], ['She arranges their flights and hotel bookings.', 'Onların uçuşlarını ve otel rezervasyonlarını ayarlar.'], ['She starts work at nine and finishes at six.', 'İşe dokuzda başlar ve altıda bitirir.'], ['This month she is working on a big conference in Antalya.', 'Bu ay Antalya’daki büyük bir konferans üzerinde çalışıyor.'], ['The best thing about her job? Cheap holidays!', 'İşinin en güzel yanı mı? Ucuz tatiller!']], { scene: 'book', cap: 'Okuma zamanı' }),
          WD(),
          MC('Where does Selin work?', ['In a travel agency.', 'In a hotel.', 'At the airport.'], '', { full: 'She works in a travel agency.' }),
          MC('Who are her usual customers?', ['Business customers.', 'Students.', 'Families with children.']),
          MC('What is she doing this month?', ['She is working on a conference.', 'She is on holiday.', 'She is learning English.']),
          MC('Why does Selin like her job?', ['Because of the cheap holidays.', 'Because she works at night.', 'Because she meets her family.']),
          F('Selin ___ (start) work at nine.', 'starts'),
          F('This month she ___ (work) on a conference.', 'is working|’s working'),
          R('Klasik sınavda cevap yazma', `<div class="rule">Soru: <b>What time does she finish work?</b><br>Cevap: She <b>finishes</b> work at six.<br>(does → fiil + s/es olarak cevaba geçer)</div><div class="tip">Soruda <b>does</b> varsa cevapta fiile -s ekle; <b>is … -ing</b> varsa cevapta da <b>is … -ing</b> kullan.</div>`),
          W('Soru: What time does she finish work? (İngilizce tam cümleyle cevapla)', 'She finishes work at six.|She finishes work at 6.|She finishes at six.|She finishes work at six o’clock.', 'She ___ work at …'),
          W('Soru: Where does Selin work? (tam cümle)', 'She works in a travel agency.|She works in a large travel agency in Istanbul.|She works in a travel agency in Istanbul.|Selin works in a travel agency.'),
          W('Soru: What does she arrange? (tam cümle)', 'She arranges flights and hotel bookings.|She arranges flights and hotel bookings for business customers.'),
          O('Bu ay büyük bir konferans üzerinde çalışıyor.', 'This month she is working on a big conference.')
        ]
      }
    ]
  });
})();
