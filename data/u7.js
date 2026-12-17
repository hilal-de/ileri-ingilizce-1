// Ünite 7 — Present Perfect (EnglishClub: Present Perfect; kitap: Itineraries, Car and equipment hire)
(function () {
  const { R, WD, MC, LI, F, O, M, W, unit } = H;
  unit({
    id: 'u7', num: 'VII', title: 'Present Perfect', tr: 'have/has + V3 · ever/never · just/already/yet · for/since', icon: '🌉',
    open: [
      { q: 'Write about your experiences: 3 things you have done and 2 things you have never done.', tr: 'Deneyimlerin: yaptığın 3 şey ve hiç yapmadığın 2 şey.', model: 'I have been to Istanbul three times. I have eaten sushi. I have cooked for twenty people. I have never flown in a plane. I have never seen snow in Antalya.', tips: 'have + V3 (been, eaten, cooked) · never + V3' },
      { q: 'Answer: How long have you studied at Harran University? How long have you known your best friend? (use for / since)', tr: 'for / since ile cevapla.', model: 'I have studied at Harran University since September 2024. I have known my best friend for ten years.', tips: 'for + süre (for ten years) · since + başlangıç noktası (since 2024)' },
      { q: 'Write a short itinerary for a 3-day tour and say which places you have already visited.', tr: '3 günlük tur programı yaz; hangi yerleri zaten gördüğünü belirt.', model: 'Day 1: We leave Istanbul at 9 a.m. and fly to Kayseri. Day 2: We visit the underground cities in Cappadocia. Day 3: We take a balloon trip and return to Istanbul. I have already visited Cappadocia, but I have never taken a balloon trip.', tips: 'Program: Present Simple (We leave…). Deneyim: Present Perfect (I have already…).' }
    ],
    lessons: [
      {
        id: 'u7l1', icon: '🧩', title: 'Have + Past Participle', sub: 'Yapı ve V3 (üçüncü hâl)', scene: 'tl_perfect',
        vocab: [['been', 'bulunmuş, gitmiş (be→V3)', 'biin', '🧳'], ['seen', 'görmüş (see)', 'siin', '👀'], ['done', 'yapmış (do)', 'dan', '✔️'], ['gone', 'gitmiş (go)', 'gon', '🚶'], ['eaten', 'yemiş (eat)', 'iitın', '🍽'], ['written', 'yazmış (write)', 'ritın', '✍️'], ['taken', 'almış (take)', 'teykın', '🤲'], ['made', 'yapmış (make)', 'meyd', '🛠'], ['bought', 'satın almış (buy)', 'boot', '🛍'], ['broken', 'kırmış (break)', 'broukın', '💔'], ['flown', 'uçmuş (fly)', 'floun', '✈️'], ['driven', 'sürmüş (drive)', 'drivın', '🚗'], ['known', 'bilmiş, tanımış (know)', 'noun', '🧠'], ['finished', 'bitirmiş (düzenli)', 'finişt', '🏁']],
        sent: [['I have bought a car.', 'Bir araba aldım (artık arabam var).'], ['John has broken his leg.', 'John bacağını kırmış (şu an kırık).'], ['She has not been to Rome.', 'O Roma’ya hiç gitmedi.'], ['Have you finished? — Yes, I have.', 'Bitirdin mi? — Evet.']],
        summary: '<p><b>have/has + V3</b>. I/you/we/they <b>have</b> (’ve) · he/she/it <b>has</b> (’s). Olumsuz: haven’t / hasn’t + V3. Soru: Have you…? / Has she…? Düzenli fiilde V3 = V2 (worked). Düzensizler ezberlenir: go-went-<b>gone</b>, see-saw-<b>seen</b>, eat-ate-<b>eaten</b>, be-was-<b>been</b>.</p>',
        steps: [
          R('Geçmişle şimdi arasında köprü', `<p><b>Present Perfect</b>, geçmişte olan ama <b>şimdiyle bağlantısı</b> olan şeyleri anlatır. Ne zaman olduğu değil, <b>olup olmadığı</b> önemlidir.</p><div class="rule">Özne + <b>have / has</b> + <b>V3</b> (past participle)</div><table class="t"><tr><th>Olumlu</th><th>Olumsuz</th><th>Soru</th></tr><tr><td>I have finished.</td><td>I haven’t finished.</td><td>Have you finished?</td></tr><tr><td>She has seen it.</td><td>She hasn’t seen it.</td><td>Has she seen it?</td></tr></table><div class="tip">Kısaltma: I’ve, you’ve, we’ve, they’ve, he’s, she’s. Dikkat: <b>he’s</b> hem “he is” hem “he has” olabilir → arkasındaki fiile bak: he’s <b>gone</b> = he has gone.</div>`, [['I have bought a car.', 'Araba aldım (artık var).'], ['She has not been to Rome.', 'Roma’ya hiç gitmedi.'], ['Have you finished?', 'Bitirdin mi?']], { k: 'EnglishClub: Present Perfect', scene: 'tl_perfect', cap: 'Geçmişten şimdiye uzanan bağ' }),
          WD(),
          R('Fiilin 3 hâli', `<table class="t"><tr><th>V1</th><th>V2 (past)</th><th>V3 (participle)</th></tr><tr><td>work</td><td>worked</td><td>worked</td></tr><tr><td>be</td><td>was/were</td><td><b>been</b></td></tr><tr><td>go</td><td>went</td><td><b>gone</b></td></tr><tr><td>see</td><td>saw</td><td><b>seen</b></td></tr><tr><td>eat</td><td>ate</td><td><b>eaten</b></td></tr><tr><td>do</td><td>did</td><td><b>done</b></td></tr><tr><td>write</td><td>wrote</td><td><b>written</b></td></tr><tr><td>take</td><td>took</td><td><b>taken</b></td></tr><tr><td>fly</td><td>flew</td><td><b>flown</b></td></tr><tr><td>drive</td><td>drove</td><td><b>driven</b></td></tr><tr><td>break</td><td>broke</td><td><b>broken</b></td></tr><tr><td>know</td><td>knew</td><td><b>known</b></td></tr><tr><td>buy / make / have</td><td>bought / made / had</td><td>bought / made / had</td></tr></table>`),
          MC('She ___ finished her work.', ['has', 'have', 'is'], '', { full: 'She has finished her work.' }),
          MC('“eat” fiilinin V3 hâli?', ['eaten', 'ate', 'eated']),
          MC('“go” fiilinin V3 hâli?', ['gone', 'went', 'goed']),
          MC('___ you seen my keys?', ['Have', 'Has', 'Did'], '', { full: 'Have you seen my keys?' }),
          M([['see', 'seen'], ['write', 'written'], ['take', 'taken'], ['do', 'done'], ['fly', 'flown']], 'Fiili V3 hâliyle eşleştir'),
          F('I have ___ (write) three emails today.', 'written'),
          F('He has ___ (break) his leg.', 'broken'),
          F('We ___ (not) finished yet.', 'haven’t|have not|havent'),
          F('They have ___ (buy) a new oven.', 'bought'),
          O('Bitirdin mi?', 'Have you finished?'),
          W('Yeni bir araba aldım.', 'I have bought a new car.|I’ve bought a new car.'),
          W('O (kadın) Roma’ya hiç gitmedi.', 'She has not been to Rome.|She hasn’t been to Rome.|She has never been to Rome.'),
          W('Ödevimi yaptım.', 'I have done my homework.|I’ve done my homework.|I have finished my homework.')
        ]
      },
      {
        id: 'u7l2', icon: '🌍', title: 'Have you ever…?', sub: 'Deneyimler: ever, never, been / gone (Itineraries)',
        vocab: [['ever', 'hiç (soruda)', 'evır', '❔', 'Have you ever been to Venice?'], ['never', 'hiç (olumsuz)', 'nevır', '🚫'], ['once', 'bir kez', 'vans', '1️⃣'], ['twice', 'iki kez', 'tvays', '2️⃣'], ['three times', 'üç kez', 'thrii taymz', '3️⃣'], ['experience', 'deneyim', 'ikspiıriıns', '🎒'], ['itinerary', 'seyahat programı', 'aytinırıri', '🗺'], ['in fact', 'aslında', 'in fekt', '💡'], ['very little', 'çok az', 'veri litıl', '🤏'], ['caviar', 'havyar', 'keviaar', '🐟'], ['alien', 'uzaylı', 'eyliın', '👽']],
        sent: [['Have you ever been to Venice? — No. In fact I’ve seen very little of Italy.', 'Hiç Venedik’e gittin mi? — Hayır. Aslında İtalya’yı çok az gördüm.'], ['We have never eaten caviar.', 'Hiç havyar yemedik.'], ['I have been to London twice.', 'Londra’ya iki kez gittim.'], ['She has gone to Paris. (She is there now.)', 'Paris’e gitti (şu an orada).']],
        summary: '<p>Deneyim: <b>Have you ever + V3?</b> — Yes, I have. / No, I’ve never… Sayı: once, twice, three times. <b>been to</b> = gidip dönmüş · <b>gone to</b> = gitmiş, hâlâ orada. Belli bir zaman söylersen (last year) → Past Simple!</p>',
        steps: [
          R('Hayatın boyunca…', `<p>“Hayatında hiç … yaptın mı?” sorusu Present Perfect’in en sevdiği iştir. <b>Ne zaman</b> olduğu önemli değil, <b>olmuş mu</b>?</p><div class="rule">Have you <b>ever</b> + V3 …?<br>I have <b>never</b> + V3 …<br>I have + V3 … <b>once / twice / three times</b>.</div>`, [['Have you ever seen an alien?', 'Hiç uzaylı gördün mü?'], ['I have seen an alien!', 'Uzaylı gördüm!'], ['We have never eaten caviar.', 'Hiç havyar yemedik.'], ['I’ve been to London twice.', 'Londra’ya iki kez gittim.']], { k: 'EnglishClub: experience' }),
          WD(),
          R('been mi, gone mu?', `<table class="t"><tr><th></th><th>Anlam</th></tr><tr><td>She has <b>been</b> to Paris.</td><td>Paris’e gidip <b>döndü</b> (deneyim).</td></tr><tr><td>She has <b>gone</b> to Paris.</td><td>Paris’e <b>gitti</b>, şu an orada.</td></tr></table><p>Kitabın <i>Itineraries</i> ünitesinde Roma’daki acentede: “Have you been to Florence before?”</p>`),
          MC('___ you ever been to Venice?', ['Have', 'Did', 'Has'], '', { full: 'Have you ever been to Venice?' }),
          MC('Ali isn’t here. He ___ to the bank.', ['has gone', 'has been', 'have gone'], 'Şu an orada → gone.', { full: 'He has gone to the bank.' }),
          MC('I ___ sushi. Is it nice?', ['have never eaten', 'have ever eaten', 'never have ate']),
          F('I have ___ to Antalya three times.', 'been'),
          F('Have you ___ (ever / cook) for twenty people?', 'ever cooked'),
          F('She has ___ flown in a plane. She’s afraid!', 'never'),
          LI('Have you ever been to Florence before?', ['Daha önce hiç Floransa’ya gittin mi?', 'Floransa’ya ne zaman gideceksin?', 'Floransa’da mı yaşıyorsun?']),
          M([['ever', 'hiç (soru)'], ['never', 'hiç (olumsuz)'], ['once', 'bir kez'], ['twice', 'iki kez'], ['itinerary', 'seyahat programı']]),
          O('Hiç Venedik’e gittin mi?', 'Have you ever been to Venice?'),
          W('Hiç havyar yemedim.', 'I have never eaten caviar.|I’ve never eaten caviar.'),
          W('Londra’ya iki kez gittim.', 'I have been to London twice.|I’ve been to London twice.'),
          W('Hiç kar gördün mü?', 'Have you ever seen snow?')
        ]
      },
      {
        id: 'u7l3', icon: '⚡', title: 'Just, Already, Yet', sub: 'Yeni olmuş, zaten olmuş, henüz olmamış',
        vocab: [['just', 'az önce, yeni', 'cast', '⚡'], ['already', 'zaten, çoktan', 'olredi', '✅'], ['yet', 'henüz (olumsuz) / -dı mı? (soru)', 'yet', '⏳'], ['still', 'hâlâ', 'stil', '⏸'], ['arrive', 'varmak', 'ırayv', '🛬'], ['clean', 'temizlemek', 'kliin', '🧹'], ['prepare', 'hazırlamak', 'pripeır', '🥣'], ['order', 'sipariş etmek', 'oordır', '🧾'], ['lose', 'kaybetmek (V3: lost)', 'luuz', '🔍'], ['news', 'haber', 'nyuuz', '📰']],
        sent: [['The guests have just arrived.', 'Misafirler az önce geldi.'], ['I have already cleaned the kitchen.', 'Mutfağı zaten temizledim.'], ['Have you ordered yet?', 'Sipariş verdiniz mi?'], ['The chef hasn’t prepared the sauce yet.', 'Şef sosu henüz hazırlamadı.']],
        summary: '<p><b>just</b> (az önce) ve <b>already</b> (zaten) have ile V3 <u>arasına</u>: I have <b>just</b> eaten. <b>yet</b> olumsuz ve soruda <u>sonda</u>: I haven’t eaten <b>yet</b>. / Have you eaten <b>yet</b>?</p>',
        steps: [
          R('Mutfakta haberler', `<table class="t"><tr><th>Kelime</th><th>Anlam</th><th>Yeri</th><th>Örnek</th></tr><tr><td><b>just</b></td><td>az önce</td><td>have + just + V3</td><td>I’ve <b>just</b> finished.</td></tr><tr><td><b>already</b></td><td>zaten, çoktan</td><td>have + already + V3</td><td>She’s <b>already</b> left.</td></tr><tr><td><b>yet</b></td><td>henüz / mi?</td><td>cümle sonu (olumsuz, soru)</td><td>I haven’t finished <b>yet</b>. Have you finished <b>yet</b>?</td></tr></table>`, [['The guests have just arrived.', 'Misafirler az önce geldi.'], ['I have already cleaned the kitchen.', 'Mutfağı zaten temizledim.'], ['Have you ordered yet?', 'Sipariş verdiniz mi?'], ['The sauce isn’t ready. The chef hasn’t prepared it yet.', 'Sos hazır değil. Şef henüz hazırlamadı.']], { scene: 'kitchen', cap: 'Mutfakta neler oldu?' }),
          WD(),
          R('Değişiklik ve yeni haber', `<p>EnglishClub’a göre Present Perfect bir <b>değişikliği</b> de anlatır: önceki durum ≠ şimdiki durum.</p>`, [['I have lost my key. (I can’t open the door now.)', 'Anahtarımı kaybettim (şimdi kapıyı açamıyorum).'], ['Look! It has stopped raining.', 'Bak! Yağmur durdu.'], ['Prices have gone up.', 'Fiyatlar arttı.']]),
          MC('Hangisi doğru?', ['I have just finished.', 'I have finished just.', 'I just have finish.']),
          MC('Have you done your homework ___?', ['yet', 'already', 'just'], '', { full: 'Have you done your homework yet?' }),
          MC('“Zaten yedim.”', ['I have already eaten.', 'I have eaten yet.', 'I have just yet eaten.']),
          F('The bus hasn’t come ___.', 'yet'),
          F('We have ___ booked the hotel. (zaten)', 'already'),
          F('She has ___ left. You missed her! (az önce)', 'just'),
          F('I ___ (lose) my phone. Can you call it?', 'have lost|’ve lost|ve lost'),
          O('Misafirler az önce geldi.', 'The guests have just arrived.'),
          O('Sipariş verdiniz mi?', 'Have you ordered yet?'),
          W('Mutfağı zaten temizledim.', 'I have already cleaned the kitchen.|I’ve already cleaned the kitchen.'),
          W('Henüz bitirmedim.', 'I haven’t finished yet.|I have not finished yet.'),
          W('Anahtarımı kaybettim.', 'I have lost my key.|I’ve lost my key.|I have lost my keys.')
        ]
      },
      {
        id: 'u7l4', icon: '⏳', title: 'For & Since', sub: 'Süregelen durumlar (Car and equipment hire)',
        vocab: [['for', 'süresince (süre)', 'foor', '⏳'], ['since', '-den beri (başlangıç)', 'sins', '🚩'], ['how long', 'ne zamandır', 'hau long', '⌛'], ['hire', 'kiralamak', 'hayır', '🚗', 'I’d like to hire a car.'], ['mileage', 'kilometre/mil', 'maylic', '🛣', 'unlimited mileage'], ['driver', 'sürücü', 'drayvır', '🧑‍✈️'], ['insurance', 'sigorta', 'inşuırıns', '🛡'], ['include', 'içermek', 'inkluud', '📦'], ['equipment', 'ekipman', 'ikuipmınt', '🎿'], ['month', 'ay', 'manth', '🗓']],
        sent: [['I have worked here since June.', 'Hazirandan beri burada çalışıyorum.'], ['We’ve been busy for the last month or so.', 'Son bir aydır falan meşgulüz.'], ['I haven’t driven on the right since I was in France.', 'Fransa’dayken beri sağdan direksiyon kullanmadım.'], ['How long have you lived in Urfa? — For ten years.', 'Ne zamandır Urfa’da yaşıyorsun? — On yıldır.'], ['The price includes unlimited mileage and insurance.', 'Fiyata sınırsız kilometre ve sigorta dahil.']],
        summary: '<p>Geçmişte başlayıp <b>hâlâ süren</b> durum → Present Perfect. <b>for</b> + süre (for two hours, for a long time) · <b>since</b> + başlangıç noktası (since 9 o’clock, since 2020, since I left school). Soru: <b>How long have you…?</b> Türkçede “-dır / -den beri … -yorum” dediğimiz yer!</p>',
        steps: [
          R('“-dır / -den beri”', `<p>Türkçede “On yıl<b>dır</b> burada yaşıyor<b>um</b>” deriz (şimdiki zaman!). İngilizcede bu <b>Present Perfect</b> olur:</p><div class="rule">I <b>have lived</b> here <b>for</b> ten years. ✓<br><s>I am living here for ten years.</s> ✗</div><table class="t"><tr><th>for + süre</th><th>since + başlangıç</th></tr><tr><td>for twenty minutes</td><td>since 9 o’clock</td></tr><tr><td>for six months</td><td>since January</td></tr><tr><td>for a long time</td><td>since 2020</td></tr><tr><td>for ten years</td><td>since I left school</td></tr></table>`, [['I have worked here since June.', 'Hazirandan beri burada çalışıyorum.'], ['She has known him for five years.', 'Onu beş yıldır tanıyor.'], ['How long have you been a chef?', 'Ne zamandır şefsin?']], { k: 'EnglishClub: for / since', scene: 'tl_perfect' }),
          WD(),
          R('Araç kiralama ofisinde', ``, [['I’d like to hire a car for a week.', 'Bir haftalığına araba kiralamak istiyorum.'], ['The price includes unlimited mileage, insurance and tax.', 'Fiyata sınırsız kilometre, sigorta ve vergi dahil.'], ['Will you be the only driver?', 'Tek sürücü siz mi olacaksınız?'], ['How long have you had your licence?', 'Ne zamandır ehliyetiniz var?'], ['I’ve had it since 2019.', '2019’dan beri var.']]),
          MC('I have lived here ___ 2015.', ['since', 'for', 'ago'], '', { full: 'I have lived here since 2015.' }),
          MC('She has worked in this hotel ___ six months.', ['for', 'since', 'from'], '', { full: 'She has worked in this hotel for six months.' }),
          MC('“On yıldır onu tanıyorum.”', ['I have known him for ten years.', 'I know him for ten years.', 'I am knowing him since ten years.']),
          F('We haven’t seen them ___ Christmas.', 'since'),
          F('He has been ill ___ three days.', 'for'),
          F('How ___ have you studied English?', 'long'),
          F('I ___ (know) her since we were children.', 'have known|’ve known|ve known'),
          M([['for', 'süre'], ['since', 'başlangıç'], ['hire', 'kiralamak'], ['insurance', 'sigorta'], ['driver', 'sürücü']]),
          O('Ne zamandır Urfa’da yaşıyorsun?', 'How long have you lived in Urfa?'),
          W('Hazirandan beri burada çalışıyorum.', 'I have worked here since June.|I’ve worked here since June.|I have been working here since June.'),
          W('Onu beş yıldır tanıyorum.', 'I have known him for five years.|I have known her for five years.|I’ve known him for five years.|I’ve known her for five years.'),
          W('Bir haftalığına araba kiralamak istiyorum.', 'I would like to hire a car for a week.|I’d like to hire a car for a week.|I would like to rent a car for a week.|I’d like to rent a car for a week.')
        ]
      },
      {
        id: 'u7l5', icon: '⚖️', title: 'Present Perfect or Past Simple?', sub: 'En çok karışan ikili',
        vocab: [['in 2019', '2019’da', 'in tuentinayntiin', '📅'], ['when?', 'ne zaman?', 'ven', '⏰'], ['this year', 'bu yıl', 'dis yiır', '📆'], ['lunch', 'öğle yemeği', 'lanç', '🥪'], ['win', 'kazanmak (won)', 'vin', '🏆'], ['meet', 'tanışmak (met)', 'miit', '🤝']],
        sent: [['I have been to Paris. I went there in 2019.', 'Paris’e gittim. 2019’da gittim.'], ['Have you had lunch? (UK) / Did you have lunch? (US)', 'Öğle yemeği yedin mi?'], ['She has lost her bag. She lost it yesterday.', 'Çantasını kaybetti. Dün kaybetti.']],
        summary: '<p><b>Zaman belli</b> (yesterday, last year, in 2019, ago, when?) → <b>Past Simple</b>. <b>Zaman belli değil / şimdiye bağlı</b> (ever, never, just, already, yet, for, since, this week) → <b>Present Perfect</b>. Sohbet genelde Perfect ile açılır, ayrıntıya Past ile geçilir.</p>',
        steps: [
          R('Zaman belli mi?', `<table class="t"><tr><th>Present Perfect</th><th>Past Simple</th></tr><tr><td>Ne zaman? → önemli değil / bilinmiyor</td><td>Ne zaman? → belli</td></tr><tr><td>ever, never, just, already, yet, for, since, so far, this week</td><td>yesterday, last week, in 2019, two days ago, when…?</td></tr><tr><td>I <b>have been</b> to Paris.</td><td>I <b>went</b> to Paris <b>in 2019</b>.</td></tr><tr><td>She <b>has lost</b> her bag.</td><td>She <b>lost</b> it <b>yesterday</b>.</td></tr></table><div class="warn"><s>I have seen him yesterday.</s> ✗ → I <b>saw</b> him yesterday. ✓</div>`, [['Have you ever been to Italy? — Yes, I have.', 'Hiç İtalya’ya gittin mi? — Evet.'], ['When did you go? — I went last summer.', 'Ne zaman gittin? — Geçen yaz gittim.']], { k: 'EnglishClub: Present Perfect vs Past Simple' }),
          WD(),
          R('Sohbetin akışı', `<p>Kitaptaki iş görüşmesi gibi: önce deneyim (Perfect), sonra ayrıntı (Past).</p>`, [['Interviewer: Have you worked in tourism before?', 'Daha önce turizmde çalıştınız mı?'], ['Candidate: Yes, I have. I worked in Tunisia for the first year.', 'Evet. İlk yıl Tunus’ta çalıştım.'], ['Candidate: Then I was transferred to Bodrum in Turkey.', 'Sonra Türkiye’de Bodrum’a nakledildim.']]),
          MC('I ___ him yesterday.', ['saw', 'have seen', 'have saw'], 'yesterday → Past Simple.', { full: 'I saw him yesterday.' }),
          MC('I ___ this film three times.', ['have seen', 'saw yesterday', 'see'], '', { full: 'I have seen this film three times.' }),
          MC('When ___ to London?', ['did you go', 'have you gone', 'have you been'], 'When? → Past Simple.', { full: 'When did you go to London?' }),
          MC('We ___ in Urfa since 2010.', ['have lived', 'lived', 'live'], '', { full: 'We have lived in Urfa since 2010.' }),
          F('She ___ (visit) Rome in 2022.', 'visited'),
          F('I ___ (never / try) Thai food.', 'have never tried|’ve never tried|ve never tried'),
          F('They ___ (arrive) two hours ago.', 'arrived'),
          F('___ you finished your homework yet?', 'Have'),
          O('Ne zaman gittin?', 'When did you go?'),
          W('Paris’e iki kez gittim. Son olarak geçen yıl gittim.', 'I have been to Paris twice. I last went there last year.|I have been to Paris twice. I went there last year.|I’ve been to Paris twice. I went there last year.'),
          W('Onu dün gördüm.', 'I saw him yesterday.|I saw her yesterday.'),
          W('Bu yıl çok kitap okudum.', 'I have read a lot of books this year.|I have read many books this year.|I’ve read a lot of books this year.')
        ]
      }
    ]
  });
})();
