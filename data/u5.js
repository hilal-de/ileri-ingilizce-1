// Ünite 5 — Past Simple (test-english.com A2 Past simple; kitap: Methods of payment)
(function () {
  const { R, WD, MC, LI, F, O, M, W, unit } = H;
  unit({
    id: 'u5', num: 'V', title: 'Past Simple', tr: 'Geçmiş zaman: was/were, -ed, düzensiz fiiller, did · Methods of payment', icon: '🕰',
    open: [
      { q: 'Write about your last holiday or last weekend (5–6 sentences).', tr: 'Son tatilini ya da geçen hafta sonunu anlat (5–6 cümle).', model: 'Last summer I went to Antalya with my family. We stayed in a small hotel near the beach. The weather was very hot. We swam in the sea every day and ate fresh fish. One evening we visited the old town. It was a wonderful holiday.', tips: 'last summer / yesterday / two years ago + V2 (went, stayed, was, swam, ate, visited)' },
      { q: 'What did you do yesterday? Write 5 sentences, including one negative sentence.', tr: 'Dün ne yaptın? 5 cümle, biri olumsuz olsun.', model: 'Yesterday I got up at eight. I had breakfast and went to university. I studied English in the library. I didn’t cook dinner, because I was tired. I watched a film and went to bed at eleven.', tips: 'Olumsuz: didn’t + fiil yalın (I didn’t cook).' },
      { q: 'Write a dialogue: a guest pays the hotel bill at reception.', tr: 'Resepsiyonda otel hesabını ödeyen misafir diyaloğu yaz.', model: 'Receptionist: Good morning. Are you checking out? Guest: Yes. Could I have my bill, please? Receptionist: Here you are. That comes to £245. How would you like to pay? Guest: By credit card. Receptionist: Thank you. Did you enjoy your stay? Guest: Yes, we had a lovely time.', tips: 'That comes to… / How would you like to pay? / by credit card / in cash' }
    ],
    lessons: [
      {
        id: 'u5l1', icon: '⏪', title: 'Was / Were', sub: '“to be” fiilinin geçmişi', scene: 'tl_past',
        vocab: [['was', 'idi (I/he/she/it)', 'voz', '⏪'], ['were', 'idi (you/we/they)', 'vör', '⏮'], ['yesterday', 'dün', 'yestırdey', '📆'], ['last night', 'dün gece', 'laast nayt', '🌙'], ['last week', 'geçen hafta', 'laast viik', '🗓'], ['ago', 'önce', 'ıgou', '⏳', 'two days ago'], ['weather', 'hava (durumu)', 'vedır', '🌦'], ['hot', 'sıcak', 'hot', '🔥'], ['cold', 'soğuk', 'kould', '🥶'], ['delicious', 'lezzetli', 'dilişıs', '😋'], ['crowded', 'kalabalık', 'kraudıd', '👥'], ['born', 'doğmuş', 'boorn', '👶', 'I was born in 2005.']],
        sent: [['I was at home yesterday.', 'Dün evdeydim.'], ['The weather was very hot.', 'Hava çok sıcaktı.'], ['Were you tired? — Yes, I was.', 'Yorgun muydun? — Evet.'], ['I was born in Şanlıurfa.', 'Şanlıurfa’da doğdum.']],
        summary: '<p>I / he / she / it → <b>was</b> · you / we / they → <b>were</b>. Olumsuz: <b>wasn’t / weren’t</b>. Soru: <b>Was she…? Were you…?</b> Zaman ifadeleri: yesterday, last week, two days <b>ago</b>, in 2020.</p>',
        steps: [
          R('am/is/are’ın geçmişi', `<p>Türkçedeki “-di” eki: yorgun<b>dum</b>, evde<b>ydik</b>. İngilizcede:</p><table class="t"><tr><th>Şimdi</th><th>Geçmiş</th><th>Örnek</th></tr><tr><td>I am</td><td>I <b>was</b></td><td>I was tired.</td></tr><tr><td>he/she/it is</td><td>he/she/it <b>was</b></td><td>It was cold.</td></tr><tr><td>you/we/they are</td><td>you/we/they <b>were</b></td><td>We were at home.</td></tr></table><table class="t"><tr><th>Olumsuz</th><th>Soru</th><th>Kısa cevap</th></tr><tr><td>I wasn’t hungry.</td><td>Was it expensive?</td><td>Yes, it was. / No, it wasn’t.</td></tr><tr><td>They weren’t there.</td><td>Were you at work?</td><td>Yes, I was. / No, I wasn’t.</td></tr></table>`, [['I was at home yesterday.', 'Dün evdeydim.'], ['The food was delicious.', 'Yemek lezzetliydi.'], ['Where were you last night?', 'Dün gece neredeydin?']], { scene: 'tl_past', cap: 'Geçmişte bitmiş bir nokta' }),
          WD(),
          R('Geçmiş zaman ifadeleri', `<div class="rule"><b>yesterday</b> (dün) · <b>yesterday morning</b> · <b>last</b> night / week / month / year / summer · two days / three years <b>ago</b> (önce) · <b>in</b> 2020 · <b>when</b> I was a child</div><div class="warn"><s>last day</s> değil → <b>yesterday</b>. “ago” sayıdan <u>sonra</u> gelir: <b>three years ago</b>.</div>`),
          MC('The weather ___ very cold yesterday.', ['was', 'were', 'is'], '', { full: 'The weather was very cold yesterday.' }),
          MC('We ___ in Antalya last summer.', ['were', 'was', 'are'], '', { full: 'We were in Antalya last summer.' }),
          MC('___ you at work yesterday? — No, I ___.', ['Were / wasn’t', 'Was / weren’t', 'Did / didn’t']),
          F('I ___ born in 2005.', 'was'),
          F('They ___ (not) at the hotel last night.', 'were not|weren’t|werent'),
          F('Where ___ you yesterday afternoon?', 'were'),
          F('I saw him two days ___.', 'ago', '', 'Onu iki gün önce gördüm.'),
          M([['yesterday', 'dün'], ['last week', 'geçen hafta'], ['ago', 'önce'], ['crowded', 'kalabalık'], ['delicious', 'lezzetli']]),
          O('Dün evdeydim.', 'I was at home yesterday.'),
          W('Yemek çok lezzetliydi.', 'The food was very delicious.|The meal was very delicious.|The food was delicious.'),
          W('Dün gece neredeydin?', 'Where were you last night?'),
          W('Otel kalabalık değildi.', 'The hotel was not crowded.|The hotel wasn’t crowded.')
        ]
      },
      {
        id: 'u5l2', icon: '✅', title: 'Regular Verbs: -ed', sub: 'Düzenli fiiller, yazım ve okunuş',
        vocab: [['worked', 'çalıştı', 'vörkt', '💼'], ['visited', 'ziyaret etti', 'vizitıd', '🏛'], ['stayed', 'kaldı', 'steyd', '🏨'], ['cooked', 'pişirdi', 'kukt', '🍳'], ['arrived', 'vardı', 'ırayvd', '🛬'], ['studied', 'ders çalıştı', 'stadid', '📚'], ['stopped', 'durdu', 'stopt', '🛑'], ['wanted', 'istedi', 'vontıd', '🎯'], ['moved', 'taşındı', 'muuvd', '📦'], ['booked', 'rezervasyon yaptı', 'bukt', '📒'], ['paid', 'ödedi (düzensiz!)', 'peyd', '💳'], ['enjoyed', 'keyif aldı', 'encoyd', '😊']],
        sent: [['We stayed in a small hotel.', 'Küçük bir otelde kaldık.'], ['She moved to Chester three years ago.', 'Üç yıl önce Chester’a taşındı.'], ['The car suddenly stopped.', 'Araba aniden durdu.'], ['I studied English last night.', 'Dün gece İngilizce çalıştım.']],
        summary: '<p>Düzenli fiil + <b>-ed</b>, bütün öznelerde aynı: I/she/they work<b>ed</b>. Yazım: -e ile bitiyorsa <b>+d</b> (arrived) · sessiz+y → <b>ied</b> (studied) · tek heceli sesli+sessiz → <b>çift harf</b> (stopped). Okunuş: /t/ (worked), /d/ (stayed), /ıd/ (wanted, visited).</p>',
        steps: [
          R('Geçmişte bitmiş eylemler', `<div class="rule">Fiil + <b>-ed</b> → her özne için aynı!<br>I work<b>ed</b> · she work<b>ed</b> · they work<b>ed</b></div><p>Present Simple’daki gibi “he/she/it için -s” derdi <b>yok</b>. 🎉</p>`, [['I worked in a hotel last summer.', 'Geçen yaz bir otelde çalıştım.'], ['She visited her grandmother yesterday.', 'Dün büyükannesini ziyaret etti.'], ['We arrived at 10 p.m.', 'Akşam 10’da vardık.']], { k: 'test-english: Past simple form' }),
          WD(),
          R('-ed yazım kuralları', `<table class="t"><tr><th>Kural</th><th>Örnek</th></tr><tr><td>Çoğu fiil: <b>+ed</b></td><td>work → worked, visit → visited</td></tr><tr><td>-e ile bitenler: <b>+d</b></td><td>arrive → arrived, move → moved</td></tr><tr><td>sessiz + y: <b>y → ied</b></td><td>study → studied, carry → carried (ama stay → stayed, enjoy → enjoyed)</td></tr><tr><td>tek hece, sesli+sessiz: <b>son harf çift</b></td><td>stop → stopped, plan → planned</td></tr></table>`),
          R('-ed nasıl okunur?', `<table class="t"><tr><th>Ses</th><th>Ne zaman?</th><th>Örnek</th></tr><tr><td>/t/</td><td>p, k, s, sh, ch, f’den sonra</td><td>worked (vörkt), cooked (kukt), stopped</td></tr><tr><td>/d/</td><td>diğer sesler</td><td>stayed (steyd), arrived, enjoyed</td></tr><tr><td>/ıd/</td><td>t ve d’den sonra (ekstra hece!)</td><td>wanted (vontıd), visited (vizitıd), needed</td></tr></table>`, [['worked', '/t/'], ['stayed', '/d/'], ['wanted', '/ıd/']]),
          MC('“study” fiilinin geçmişi?', ['studied', 'studyed', 'studed']),
          MC('“stop” fiilinin geçmişi?', ['stopped', 'stoped', 'stopt']),
          MC('Hangisinde -ed fazladan bir hece (/ıd/) olarak okunur?', ['visited', 'cooked', 'stayed']),
          MC('The car suddenly ___.', ['stopped', 'did stop', 'stoped'], '', { full: 'The car suddenly stopped.' }),
          F('We ___ (stay) at the Hilton last year.', 'stayed'),
          F('She ___ (move) to London two years ago.', 'moved'),
          F('I ___ (plan) the menu yesterday.', 'planned'),
          F('They ___ (enjoy) the trip very much.', 'enjoyed'),
          O('Küçük bir otelde kaldık.', 'We stayed in a small hotel.'),
          W('Geçen yaz bir restoranda çalıştım.', 'I worked in a restaurant last summer.|Last summer I worked in a restaurant.'),
          W('Dün gece İngilizce çalıştım.', 'I studied English last night.|Last night I studied English.'),
          W('Akşam yemeğini annem pişirdi.', 'My mother cooked dinner.|My mother cooked the dinner.|Mum cooked dinner.')
        ]
      },
      {
        id: 'u5l3', icon: '🌀', title: 'Irregular Verbs', sub: 'Düzensiz fiiller (en önemli 40)',
        vocab: [['go → went', 'gitmek → gitti', 'gou → vent', '🚶'], ['have → had', 'sahip olmak/yemek → oldu/yedi', 'hev → hed', '🍽'], ['eat → ate', 'yemek → yedi', 'iit → eyt', '🍕'], ['drink → drank', 'içmek → içti', 'drink → drenk', '🥤'], ['see → saw', 'görmek → gördü', 'sii → soo', '👀'], ['come → came', 'gelmek → geldi', 'kam → keym', '🏃'], ['get → got', 'almak/olmak → aldı', 'get → got', '📥'], ['make → made', 'yapmak → yaptı', 'meyk → meyd', '🛠'], ['take → took', 'almak/götürmek → aldı', 'teyk → tuk', '🤲'], ['buy → bought', 'satın almak → aldı', 'bay → boot', '🛍'], ['pay → paid', 'ödemek → ödedi', 'pey → peyd', '💳'], ['leave → left', 'ayrılmak → ayrıldı', 'liiv → left', '🚪'], ['meet → met', 'buluşmak → buluştu', 'miit → met', '🤝'], ['swim → swam', 'yüzmek → yüzdü', 'swim → swem', '🏊'], ['write → wrote', 'yazmak → yazdı', 'rayt → rout', '✍️'], ['give → gave', 'vermek → verdi', 'giv → geyv', '🎁'], ['say → said', 'söylemek → söyledi', 'sey → sed', '💬'], ['tell → told', 'anlatmak → anlattı', 'tel → tould', '🗣'], ['find → found', 'bulmak → buldu', 'faynd → faund', '🔍'], ['think → thought', 'düşünmek → düşündü', 'think → thoot', '💭'], ['catch → caught', 'yakalamak → yakaladı', 'keç → koot', '🎣'], ['choose → chose', 'seçmek → seçti', 'çuuz → çouz', '👉'], ['lose → lost', 'kaybetmek → kaybetti', 'luuz → lost', '😢'], ['fly → flew', 'uçmak → uçtu', 'flay → fluu', '✈️'], ['sleep → slept', 'uyumak → uyudu', 'sliip → slept', '😴'], ['put → put', 'koymak → koydu', 'put → put', '📥'], ['cut → cut', 'kesmek → kesti', 'kat → kat', '🔪'], ['begin → began', 'başlamak → başladı', 'bigin → bigen', '🏁']],
        sent: [['We went to Vancouver on holiday.', 'Tatile Vancouver’a gittik.'], ['The police caught the robber.', 'Polis hırsızı yakaladı.'], ['I chose a black shirt.', 'Siyah bir gömlek seçtim.'], ['Manchester United lost the final.', 'Manchester United finali kaybetti.'], ['I ate fresh fish and drank lemonade.', 'Taze balık yedim ve limonata içtim.']],
        summary: '<p>Düzensiz fiillerin geçmiş hâli (V2) <b>ezberlenir</b>. Kart destende hepsi var — her gün tekrar et. Bütün öznelerde aynı: I went, she went, they went.</p>',
        steps: [
          R('Kurala uymayanlar', `<p>En sık kullanılan fiillerin çoğu düzensizdir. <b>-ed</b> almazlar; geçmiş hâlleri farklıdır. Bunları şarkı gibi tekrar et: <i>go–went, see–saw, eat–ate…</i></p><table class="t"><tr><th>Fiil</th><th>Geçmiş (V2)</th><th>Fiil</th><th>Geçmiş (V2)</th></tr><tr><td>go</td><td>went</td><td>buy</td><td>bought</td></tr><tr><td>have</td><td>had</td><td>pay</td><td>paid</td></tr><tr><td>eat</td><td>ate</td><td>leave</td><td>left</td></tr><tr><td>drink</td><td>drank</td><td>meet</td><td>met</td></tr><tr><td>see</td><td>saw</td><td>swim</td><td>swam</td></tr><tr><td>come</td><td>came</td><td>write</td><td>wrote</td></tr><tr><td>get</td><td>got</td><td>give</td><td>gave</td></tr><tr><td>make</td><td>made</td><td>think</td><td>thought</td></tr><tr><td>take</td><td>took</td><td>catch</td><td>caught</td></tr><tr><td>put / cut</td><td>put / cut</td><td>fly</td><td>flew</td></tr></table>`),
          WD([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
          MC('go → ?', ['went', 'goed', 'gone']),
          MC('eat → ?', ['ate', 'eated', 'eaten']),
          MC('buy → ?', ['bought', 'buyed', 'brought']),
          WD([10, 11, 12, 13, 14, 15, 16, 17, 18]),
          MC('The police ___ the robber.', ['caught', 'catched', 'was catch'], '', { full: 'The police caught the robber.' }),
          MC('I ___ a black shirt for the party.', ['chose', 'choosed', 'did choose'], '', { full: 'I chose a black shirt for the party.' }),
          WD([19, 20, 21, 22, 23, 24, 25, 26, 27]),
          MC('Our team ___ the final.', ['lost', 'losed', 'did lose'], '', { full: 'Our team lost the final.' }),
          M([['see', 'saw'], ['take', 'took'], ['write', 'wrote'], ['think', 'thought'], ['give', 'gave']], 'Fiili geçmiş hâliyle eşleştir'),
          M([['meet', 'met'], ['leave', 'left'], ['fly', 'flew'], ['sleep', 'slept'], ['tell', 'told']], 'Fiili geçmiş hâliyle eşleştir'),
          F('We ___ (go) to the beach yesterday.', 'went'),
          F('I ___ (have) breakfast at 8.', 'had'),
          F('She ___ (write) a letter to the hotel.', 'wrote'),
          F('They ___ (fly) to London last week.', 'flew'),
          W('Tatile Antalya’ya gittik.', 'We went to Antalya on holiday.|We went on holiday to Antalya.'),
          W('Taze balık yedim.', 'I ate fresh fish.|I ate some fresh fish.'),
          W('Otelde eski bir arkadaşımla karşılaştım.', 'I met an old friend at the hotel.|I met an old friend in the hotel.')
        ]
      },
      {
        id: 'u5l4', icon: '❓', title: 'Did you…? I didn’t…', sub: 'Geçmiş zaman: olumsuz ve soru',
        vocab: [['did', 'yardımcı fiil (geçmiş)', 'did', '🔧'], ['didn’t', 'yapmadı', 'didınt', '🚫'], ['abroad', 'yurt dışı(na)', 'ıbrood', '🌍', 'Did you go abroad last year?'], ['holiday', 'tatil', 'holidey', '🏖'], ['ticket', 'bilet', 'tikıt', '🎫'], ['find out', 'öğrenmek, bulmak', 'faynd aut', '🔎'], ['well', 'iyi (zarf)', 'vel', '👍', 'The meeting didn’t go well.'], ['how much', 'ne kadar', 'hau maç', '💷']],
        sent: [['Did you go abroad on holiday last year? — Yes, I went to Scotland.', 'Geçen yıl tatilde yurt dışına gittin mi? — Evet, İskoçya’ya gittim.'], ['Jack didn’t come with us.', 'Jack bizimle gelmedi.'], ['How much did you pay for the car?', 'Araba için ne kadar ödedin?'], ['The meeting didn’t go well.', 'Toplantı iyi geçmedi.']],
        summary: '<p>Olumsuz: <b>didn’t + fiil yalın</b> (I didn’t go). Soru: <b>Did + özne + fiil yalın?</b> (Did you go?) — Yes, I did. / No, I didn’t. <b>Did</b> geçmişi taşıdığı için fiil V2 olmaz: <s>didn’t went</s> ✗. was/were cümlelerinde did kullanılmaz.</p>',
        steps: [
          R('did — geçmişin yardımcısı', `<p>Present Simple’daki <b>do/does</b> geçmişte <b>did</b> olur — bütün öznelerle aynı.</p><table class="t"><tr><th>Olumlu</th><th>Olumsuz</th><th>Soru</th></tr><tr><td>I went.</td><td>I <b>didn’t go</b>.</td><td><b>Did</b> you <b>go</b>?</td></tr><tr><td>She paid.</td><td>She <b>didn’t pay</b>.</td><td><b>Did</b> she <b>pay</b>?</td></tr></table><div class="warn">did zaten geçmişi gösterir → fiil <b>yalın</b> kalır:<br><s>Did you went?</s> ✗ <s>He didn’t came.</s> ✗<br>Did you <b>go</b>? ✓ He didn’t <b>come</b>. ✓</div>`, [['Did you enjoy the trip? — Yes, I did.', 'Geziden keyif aldın mı? — Evet.'], ['We didn’t stay long.', 'Uzun kalmadık.'], ['Where did you go?', 'Nereye gittin?']], { k: 'test-english: Past simple' }),
          WD(),
          MC('___ you go by plane?', ['Did', 'Went', 'Do'], '', { full: 'Did you go by plane?' }),
          MC('Jack ___ with us.', ['didn’t come', 'didn’t came', 'wasn’t come'], '', { full: 'Jack didn’t come with us.' }),
          MC('The meeting ___ well.', ['didn’t go', 'went not', 'didn’t went'], '', { full: 'The meeting didn’t go well.' }),
          MC('How much ___ for the car?', ['did you pay', 'payed you', 'did you paid'], '', { full: 'How much did you pay for the car?' }),
          MC('When she arrived, he ___ at home.', ['wasn’t', 'didn’t was', 'weren’t'], 'to be → wasn’t; did kullanılmaz.', { full: 'When she arrived, he wasn’t at home.' }),
          F('I ___ (not / see) him yesterday.', 'didn’t see|did not see|didnt see'),
          F('What ___ you do last weekend?', 'did'),
          F('Did she call you? — No, she ___.', 'didn’t|did not|didnt'),
          F('Where did you ___ (stay)?', 'stay'),
          O('Geçen yıl yurt dışına gittin mi?', 'Did you go abroad last year?'),
          O('Toplantı iyi geçmedi.', 'The meeting didn’t go well.'),
          W('Dün ne yaptın?', 'What did you do yesterday?'),
          W('Kahvaltı yapmadım.', 'I didn’t have breakfast.|I did not have breakfast.|I didn’t eat breakfast.'),
          W('Otelde mi kaldınız? — Evet, kaldık.', 'Did you stay in a hotel? Yes, we did.|Did you stay at a hotel? Yes, we did.|Did you stay in the hotel? Yes, we did.')
        ]
      },
      {
        id: 'u5l5', icon: '📜', title: 'Past Simple: Uses & Stories', sub: 'Kullanımlar ve hikâye anlatma',
        vocab: [['then', 'sonra', 'den', '➡️'], ['after that', 'ondan sonra', 'aftır det', '⏭'], ['first', 'önce, ilk olarak', 'först', '1️⃣'], ['finally', 'sonunda', 'faynıli', '🏁'], ['suddenly', 'aniden', 'sadınli', '⚡'], ['take off', '(uçak) kalkmak', 'teyk of', '🛫'], ['relax', 'dinlenmek', 'rileks', '😌'], ['as a child', 'çocukken', 'ez ı çayld', '🧒'], ['grandfather', 'büyükbaba', 'grenfaadır', '👴'], ['story', 'hikâye', 'stoori', '📖']],
        sent: [['I saw Jim yesterday.', 'Jim’i dün gördüm.'], ['She washed her hair every day when she was young.', 'Gençken her gün saçını yıkardı.'], ['My grandfather had two brothers.', 'Büyükbabamın iki erkek kardeşi vardı.'], ['We arrived at the airport, the plane took off and we relaxed.', 'Havaalanına vardık, uçak kalktı ve rahatladık.']],
        summary: '<p>Past Simple 4 kullanım: 1) belli bir zamanda bitmiş eylem (yesterday) 2) geçmiş alışkanlık (every day when I was a child) 3) geçmiş durum (He lived with…) 4) hikâyede sıralı olaylar (arrived, took off, relaxed). Bağlaçlar: first, then, after that, finally.</p>',
        steps: [
          R('Ne zaman kullanılır?', `<table class="t"><tr><th>Kullanım</th><th>Örnek</th></tr><tr><td>1. Belli zamanda bitmiş eylem</td><td>I <b>saw</b> Jim yesterday.</td></tr><tr><td>2. Geçmişteki alışkanlık</td><td>I often <b>played</b> in the park when I was a child.</td></tr><tr><td>3. Geçmişteki durum</td><td>My grandfather <b>had</b> two brothers.</td></tr><tr><td>4. Hikâyede art arda olaylar</td><td>We <b>arrived</b>, the plane <b>took off</b> and we <b>relaxed</b>.</td></tr></table>`, null, { k: 'test-english: Past simple use', scene: 'tl_past', cap: 'Geçmişte bitti' }),
          WD(),
          R('Hikâye: Bir tatil günü', `<p>Sırayı gösteren kelimelere dikkat: <b>first, then, after that, finally</b>.</p>`, [['Last summer we went to Bodrum.', 'Geçen yaz Bodrum’a gittik.'], ['First, we checked in at a small hotel.', 'Önce küçük bir otele giriş yaptık.'], ['Then we swam in the sea.', 'Sonra denizde yüzdük.'], ['After that, we had dinner in a fish restaurant.', 'Ondan sonra bir balık restoranında akşam yemeği yedik.'], ['Suddenly it started to rain!', 'Aniden yağmur yağmaya başladı!'], ['Finally, we went back to the hotel and slept.', 'Sonunda otele döndük ve uyuduk.']], { scene: 'book' }),
          MC('Where did they go last summer?', ['To Bodrum.', 'To Antalya.', 'To London.']),
          MC('What did they do after they swam?', ['They had dinner.', 'They slept.', 'They checked in.']),
          F('First we checked in. ___ we swam in the sea.', 'Then|After that'),
          F('When I was a child, I often ___ (play) in the garden.', 'played'),
          F('He ___ (live) with his grandparents as a child.', 'lived'),
          F('Suddenly it ___ (start) to rain.', 'started'),
          O('Önce küçük bir otele giriş yaptık.', 'First we checked in at a small hotel.'),
          W('Çocukken her yaz köye giderdim.', 'When I was a child, I went to the village every summer.|As a child, I went to the village every summer.|When I was a child I went to the village every summer.|I went to the village every summer when I was a child.'),
          W('Uçak kalktı ve rahatladık.', 'The plane took off and we relaxed.'),
          W('Sonunda otele döndük.', 'Finally we went back to the hotel.|Finally, we returned to the hotel.|Finally we came back to the hotel.')
        ]
      },
      {
        id: 'u5l6', icon: '💳', title: 'Methods of Payment', sub: 'Ödeme yöntemleri (kitap ünitesi)',
        vocab: [['cash', 'nakit', 'keş', '💵'], ['cheque', 'çek', 'çek', '🧾'], ['credit card', 'kredi kartı', 'kredit kaard', '💳'], ['bill', 'fatura, hesap', 'bil', '🧾'], ['receipt', 'makbuz, fiş', 'risiit', '🧾'], ['commission', 'komisyon', 'kımişın', '％', 'We charge 2% commission.'], ['exchange rate', 'döviz kuru', 'iksçeync reyt', '💱'], ['total', 'toplam', 'toutıl', '➕'], ['including', 'dahil', 'inkluuding', '✅'], ['supplement', 'ek ücret', 'saplımınt', '➕', 'single-room supplement'], ['tip', 'bahşiş', 'tip', '🪙'], ['change', 'para üstü', 'çeync', '🪙']],
        sent: [['How would you like to pay? — By credit card, please.', 'Nasıl ödemek istersiniz? — Kredi kartıyla lütfen.'], ['Including the single-room supplement, that comes to £645.', 'Tek kişilik oda ek ücreti dahil 645 sterlin ediyor.'], ['We charge 2% commission on each transaction.', 'Her işlemde %2 komisyon alıyoruz.'], ['Can I have a receipt, please?', 'Fiş alabilir miyim lütfen?']],
        summary: '<p><b>How would you like to pay?</b> → <b>by</b> credit card / <b>by</b> cheque / <b>in</b> cash. Toplam: <b>That comes to…</b> Dahil: <b>including…</b></p>',
        steps: [
          R('Ödeme alırken', `<div class="rule">pay <b>by</b> credit card · pay <b>by</b> cheque · pay <b>in</b> cash</div>`, [['How would you like to pay?', 'Nasıl ödemek istersiniz?'], ['In cash, please.', 'Nakit lütfen.'], ['That comes to £120, including service.', 'Servis dahil 120 sterlin ediyor.'], ['Here is your receipt.', 'İşte fişiniz.'], ['Keep the change.', 'Üstü kalsın.']]),
          WD(),
          R('Geçmiş zamanla müşteriye sorular', `<p>Kitapta bu ünitenin grameri <b>Past Simple</b>. Otelden ayrılan misafire:</p>`, [['Did you enjoy your stay?', 'Konaklamanızdan memnun kaldınız mı?'], ['Did you use the mini-bar?', 'Mini barı kullandınız mı?'], ['You paid a deposit of £50 when you booked.', 'Rezervasyon yaptığınızda 50 sterlin kapora ödediniz.'], ['So the balance is £70.', 'Yani kalan tutar 70 sterlin.']]),
          MC('“Nakit ödemek” hangisi?', ['to pay in cash', 'to pay by cash card', 'to pay on cash']),
          MC('“Üstü kalsın.”', ['Keep the change.', 'Take the bill.', 'Give me change.']),
          LI('How would you like to pay?', ['Nasıl ödemek istersiniz?', 'Ne kadar ödediniz?', 'Kim ödeyecek?']),
          M([['cash', 'nakit'], ['receipt', 'fiş'], ['tip', 'bahşiş'], ['total', 'toplam'], ['exchange rate', 'döviz kuru']]),
          F('Can I pay ___ credit card?', 'by'),
          F('That ___ to £645, including the supplement.', 'comes'),
          F('Did you ___ (enjoy) your stay?', 'enjoy'),
          O('Nasıl ödemek istersiniz?', 'How would you like to pay?'),
          W('Kredi kartıyla ödeyebilir miyim?', 'Can I pay by credit card?|Could I pay by credit card?'),
          W('Fiş alabilir miyim lütfen?', 'Can I have a receipt, please?|Could I have a receipt, please?|Can I have the receipt, please?'),
          W('Konaklamanızdan memnun kaldınız mı?', 'Did you enjoy your stay?')
        ]
      }
    ]
  });
})();
