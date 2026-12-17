// Ünite 1 — İlk adımlar (sıfırdan başlangıç)
(function () {
  const { R, WD, MC, LI, F, O, M, W, unit } = H;
  unit({
    id: 'u1', num: 'I', title: 'İlk Adımlar', tr: 'Selamlaşma, alfabe, sayılar, to be', icon: '🌱',
    open: [
      { q: 'Introduce yourself. Write 4–5 sentences: your name, age, city, job/department.', tr: 'Kendini tanıt: adın, yaşın, şehrin, bölümün (4–5 cümle).', model: 'Hello! My name is Elif. I am twenty years old. I am from Şanlıurfa. I am a student at Harran University. I am in the Cookery department.', tips: 'Kalıplar: My name is… / I am … years old. / I am from … / I am a student.' },
      { q: 'Write a short dialogue: two people meet at a hotel reception.', tr: 'Otel resepsiyonunda tanışan iki kişi için kısa diyalog yaz.', model: 'A: Good morning! Welcome to the Grand Hotel. B: Good morning. My name is Ali Kaya. I have a reservation. A: Nice to meet you, Mr Kaya. How do you spell your surname? B: K-A-Y-A. A: Thank you.', tips: 'Good morning / Welcome / My name is / Nice to meet you / How do you spell…?' }
    ],
    lessons: [
      {
        id: 'u1l1', icon: '👋', title: 'Hello! Merhaba!', sub: 'Selamlaşma ve tanışma',
        vocab: [
          ['hello', 'merhaba', 'helou', '👋', 'Hello, Ali!'], ['hi', 'selam', 'hay', '🙋', 'Hi! How are you?'],
          ['good morning', 'günaydın', 'gud mórning', '🌅', 'Good morning, madam.'], ['good afternoon', 'iyi günler (öğleden sonra)', 'gud aftırnun', '☀️', ''],
          ['good evening', 'iyi akşamlar', 'gud ivning', '🌆', ''], ['good night', 'iyi geceler', 'gud nayt', '🌙', 'Good night, sleep well.'],
          ['goodbye', 'hoşça kal', 'gudbay', '🖐', 'Goodbye! See you tomorrow.'], ['thank you', 'teşekkür ederim', 'tenk yu', '🙏', 'Thank you very much.'],
          ['please', 'lütfen', 'pliiz', '🤲', 'A coffee, please.'], ['name', 'isim, ad', 'neym', '🏷', 'My name is Elif.'],
          ['nice to meet you', 'tanıştığımıza memnun oldum', 'nays tu miit yu', '🤝', ''], ['welcome', 'hoş geldiniz', 'velkım', '🌷', 'Welcome to Turkey!']
        ],
        sent: [['My name is Elif.', 'Benim adım Elif.'], ['Nice to meet you.', 'Tanıştığımıza memnun oldum.'], ['How are you? — I am fine, thank you.', 'Nasılsın? — İyiyim, teşekkür ederim.']],
        summary: '<p><b>Hello / Hi</b> = merhaba · <b>My name is …</b> = Benim adım … · <b>Nice to meet you</b> = Memnun oldum · <b>How are you?</b> — <b>I’m fine, thanks.</b></p>',
        steps: [
          R('İngilizceye hoş geldin 🌷', `<p>Bu derste <b>hiç bilmediğini varsayarak</b> başlıyoruz. Her İngilizce cümlenin yanında 🔊 var: dokun, dinle, <b>sesli tekrar et</b>. Dil, kulaktan ve ağızdan öğrenilir.</p><div class="tip">İpucu: Örneklerin altındaki <i>“okunuşu”</i> satırları Türkçe harflerle yaklaşık okunuşu gösterir. Gerçek sesi her zaman 🔊 ile kontrol et.</div>`, [['Hello!', 'Merhaba!', 'helou'], ['Welcome!', 'Hoş geldin!', 'velkım']], { scene: 'heart', cap: 'Kalbi parmağınla çevir 💗', k: 'Başlangıç' }),
          R('Günün saatine göre selam', `<table class="t"><tr><th>Saat</th><th>İngilizce</th><th>Türkçe</th></tr><tr><td>🌅 sabah</td><td>Good morning</td><td>Günaydın</td></tr><tr><td>☀️ öğleden sonra</td><td>Good afternoon</td><td>İyi günler</td></tr><tr><td>🌆 akşam</td><td>Good evening</td><td>İyi akşamlar</td></tr><tr><td>🌙 ayrılırken / yatarken</td><td>Good night</td><td>İyi geceler</td></tr></table><div class="warn"><b>Good night</b> selam değil, <u>vedalaşma</u>dır. Akşam birine ilk kez rastladığında <b>Good evening</b> dersin.</div>`),
          WD(),
          MC('Sabah 9’da otele gelen misafire ne dersin?', ['Good morning!', 'Good night!', 'Goodbye!'], 'Sabah selamı: <b>Good morning</b>.'),
          R('Tanışma kalıpları', `<p>Kendini tanıtmanın en kolay yolu:</p><div class="rule"><b>My name is</b> + isim. &nbsp;=&nbsp; Benim adım …<br><b>I am</b> + isim. (kısa: <b>I’m</b>)</div><p>Karşılık olarak:</p>`, [['Hello, my name is Elif.', 'Merhaba, benim adım Elif.'], ['Hi, I’m Can. Nice to meet you.', 'Selam, ben Can. Tanıştığımıza memnun oldum.'], ['Nice to meet you too.', 'Ben de memnun oldum.'], ['What is your name?', 'Adın ne?', 'vat iz yor neym']]),
          LI('Nice to meet you.', ['Tanıştığımıza memnun oldum.', 'Hoşça kal.', 'Teşekkür ederim.']),
          R('Hâl hatır sormak', `<p>İngilizcede en çok kullanılan soru: <b>How are you?</b> (Nasılsın?)</p>`, [['How are you?', 'Nasılsın?', 'hau ar yu'], ['I’m fine, thank you. And you?', 'İyiyim, teşekkürler. Ya sen?'], ['Very well, thanks.', 'Çok iyiyim, sağ ol.'], ['Not bad.', 'Fena değil.']]),
          M([['hello', 'merhaba'], ['goodbye', 'hoşça kal'], ['thank you', 'teşekkür ederim'], ['please', 'lütfen'], ['welcome', 'hoş geldiniz']]),
          O('Benim adım Elif.', 'My name is Elif.'),
          F('Nice to ___ you.', 'meet', '(tanışmak)', 'Tanıştığımıza memnun oldum.'),
          MC('“How are you?” sorusuna en uygun cevap hangisi?', ['I’m fine, thank you.', 'My name is Ali.', 'Good night.']),
          O('Nasılsın?', 'How are you?'),
          W('Merhaba, benim adım Elif.', 'Hello, my name is Elif.|Hello my name is Elif|Hi, my name is Elif.|Hello, I am Elif.|Hi, I am Elif.'),
          W('Tanıştığımıza memnun oldum.', 'Nice to meet you.'),
          W('Günaydın! Otelimize hoş geldiniz.', 'Good morning! Welcome to our hotel.|Good morning, welcome to our hotel.'),
          F('___ evening, sir. Welcome!', 'Good', 'Akşam selamı', 'İyi akşamlar efendim. Hoş geldiniz!')
        ]
      },
      {
        id: 'u1l2', icon: '🔤', title: 'The Alphabet', sub: 'Alfabe ve isim harfleme', scene: 'letters',
        vocab: [['spell', 'harf harf söylemek, hecelemek', 'spel', '🔡', 'How do you spell your name?'], ['letter', 'harf; mektup', 'letır', '✉️', 'A is a letter.'], ['surname', 'soyadı', 'sörneym', '🏷', 'My surname is Kaya.'], ['first name', 'ad (ön ad)', 'först neym', '🙂', 'My first name is Elif.'], ['again', 'tekrar', 'ıgen', '🔁', 'Can you say it again, please?'], ['repeat', 'tekrarlamak', 'ripiit', '🔂', 'Repeat after me.']],
        sent: [['How do you spell your name?', 'Adını nasıl hecelersin? (Harf harf söyler misin?)'], ['Can you repeat that, please?', 'Tekrar eder misiniz lütfen?']],
        summary: '<p>Rezervasyonda isim alırken: <b>How do you spell that?</b> En çok karışanlar: <b>A</b> (ey) – <b>E</b> (ii) – <b>I</b> (ay), <b>G</b> (ci) – <b>J</b> (cey), <b>W</b> (dabılyu), <b>Y</b> (vay).</p>',
        steps: [
          R('26 harf, farklı sesler', `<p>İngiliz alfabesinde 26 harf var. Türkçedeki <b>ç, ğ, ı, ö, ş, ü</b> yok; Türkçede olmayan <b>q, w, x</b> var. Harflerin <u>adları</u> Türkçeden farklı okunur:</p>
            <table class="t"><tr><th>Harf</th><th>Okunuş</th><th>Harf</th><th>Okunuş</th></tr>
            <tr><td>A</td><td>ey</td><td>N</td><td>en</td></tr><tr><td>B</td><td>bii</td><td>O</td><td>ou</td></tr><tr><td>C</td><td>sii</td><td>P</td><td>pii</td></tr><tr><td>D</td><td>dii</td><td>Q</td><td>kyuu</td></tr><tr><td>E</td><td>ii</td><td>R</td><td>aar</td></tr><tr><td>F</td><td>ef</td><td>S</td><td>es</td></tr><tr><td>G</td><td>cii</td><td>T</td><td>tii</td></tr><tr><td>H</td><td>eyç</td><td>U</td><td>yuu</td></tr><tr><td>I</td><td>ay</td><td>V</td><td>vii</td></tr><tr><td>J</td><td>cey</td><td>W</td><td>dabılyu</td></tr><tr><td>K</td><td>key</td><td>X</td><td>eks</td></tr><tr><td>L</td><td>el</td><td>Y</td><td>vay</td></tr><tr><td>M</td><td>em</td><td>Z</td><td>zed</td></tr></table>`, [['A, B, C, D, E, F, G', 'ey, bii, sii, dii, ii, ef, cii'], ['H, I, J, K, L, M, N', 'eyç, ay, cey, key, el, em, en'], ['O, P, Q, R, S, T, U', 'ou, pii, kyuu, aar, es, tii, yuu'], ['V, W, X, Y, Z', 'vii, dabılyu, eks, vay, zed']], { scene: 'letters', cap: 'Harf blokları — çevir' }),
          R('Turizmde neden önemli?', `<p>Telefonda rezervasyon alırken misafirin adını yanlış yazmamak için harf harf sorarsın:</p>`, [['How do you spell your surname?', 'Soyadınızı nasıl yazıyoruz? (harf harf)'], ['K-A-Y-A. Kaya.', 'key-ey-vay-ey'], ['Could you repeat that, please?', 'Tekrar eder misiniz lütfen?']]),
          WD(),
          LI('I', ['I (ay)', 'E (ii)', 'A (ey)'], 'Hangi harfi duydun?'),
          LI('E', ['E (ii)', 'I (ay)', 'Y (vay)'], 'Hangi harfi duydun?'),
          LI('G', ['G (cii)', 'J (cey)', 'C (sii)'], 'Hangi harfi duydun?'),
          LI('Y', ['Y (vay)', 'W (dabılyu)', 'U (yuu)'], 'Hangi harfi duydun?'),
          LI('A, L, I', ['ALİ', 'ELİ', 'ALE'], 'Hangi ismi heceledi?'),
          MC('“W” harfi nasıl okunur?', ['dabılyu', 've', 'vay']),
          M([['spell', 'hecelemek'], ['surname', 'soyadı'], ['first name', 'ön ad'], ['again', 'tekrar'], ['letter', 'harf']]),
          O('Adınızı nasıl heceliyorsunuz?', 'How do you spell your name?'),
          F('Can you ___ that, please?', 'repeat|say', '(tekrarlamak)', 'Bunu tekrar eder misiniz lütfen?'),
          W('Soyadım Kaya.', 'My surname is Kaya.|My last name is Kaya.')
        ]
      },
      {
        id: 'u1l3', icon: '🔢', title: 'Numbers', sub: 'Sayılar: 0–1000, telefon, fiyat',
        vocab: [['one', 'bir', 'van', '1️⃣'], ['two', 'iki', 'tuu', '2️⃣'], ['three', 'üç', 'thrii (dil dişlerin arasında)', '3️⃣'], ['four', 'dört', 'foor', '4️⃣'], ['five', 'beş', 'fayv', '5️⃣'], ['six', 'altı', 'siks', '6️⃣'], ['seven', 'yedi', 'sevın', '7️⃣'], ['eight', 'sekiz', 'eyt', '8️⃣'], ['nine', 'dokuz', 'nayn', '9️⃣'], ['ten', 'on', 'ten', '🔟'], ['twelve', 'on iki', 'tuelv', '🕛'], ['twenty', 'yirmi', 'tuenti', ''], ['thirty', 'otuz', 'thörti', ''], ['hundred', 'yüz', 'handrıd', '💯'], ['thousand', 'bin', 'thauzınd', ''], ['price', 'fiyat', 'prays', '🏷', 'What is the price?'], ['phone number', 'telefon numarası', 'foun nambır', '📞', 'What is your phone number?']],
        sent: [['How much is it? — It is twenty pounds.', 'Ne kadar? — Yirmi pound.'], ['My phone number is 0532 418 27 90.', 'Telefon numaram 0532 418 27 90.']],
        summary: '<p>13–19: <b>-teen</b> (thirTEEN, vurgu sonda) · 20, 30…: <b>-ty</b> (THIRty, vurgu başta). Telefonda 0 = <b>oh</b>; aynı iki rakam = <b>double</b> (77 = double seven).</p>',
        steps: [
          R('0’dan 12’ye', `<p>Önce temel sayılar. Hepsini 🔊 ile dinle ve parmakla sayarak tekrar et.</p>`, [['zero, one, two, three', '0, 1, 2, 3', 'ziirou, van, tuu, thrii'], ['four, five, six, seven', '4, 5, 6, 7', 'foor, fayv, siks, sevın'], ['eight, nine, ten', '8, 9, 10', 'eyt, nayn, ten'], ['eleven, twelve', '11, 12', 'ilevın, tuelv']]),
          WD([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
          R('-teen mi, -ty mi? Dikkat!', `<table class="t"><tr><th>13–19 (-teen)</th><th>20–90 (-ty)</th></tr><tr><td>thir<b>teen</b> 13</td><td><b>thir</b>ty 30</td></tr><tr><td>four<b>teen</b> 14</td><td><b>for</b>ty 40</td></tr><tr><td>fif<b>teen</b> 15</td><td><b>fif</b>ty 50</td></tr><tr><td>six<b>teen</b> 16</td><td><b>six</b>ty 60</td></tr><tr><td>seven<b>teen</b> 17</td><td><b>seven</b>ty 70</td></tr><tr><td>eigh<b>teen</b> 18</td><td><b>eigh</b>ty 80</td></tr><tr><td>nine<b>teen</b> 19</td><td><b>nine</b>ty 90</td></tr></table><div class="warn">Yazımda dikkat: <b>forty</b> (fourty değil!), <b>fifteen/fifty</b>, <b>eighteen</b>.</div><div class="rule">21 = twenty-one · 45 = forty-five · 100 = a/one hundred · 250 = two hundred and fifty · 1000 = a/one thousand</div>`, [['thirteen — thirty', '13 — 30'], ['fifteen — fifty', '15 — 50'], ['eighteen — eighty', '18 — 80'], ['two hundred and fifty', '250']]),
          LI('fifteen', ['15', '50', '5']), LI('forty', ['40', '14', '4']), LI('eighty-eight', ['88', '18', '80']),
          MC('“90” nasıl yazılır?', ['ninety', 'nineteen', 'ninty']),
          MC('“40” nasıl yazılır?', ['forty', 'fourty', 'fourteen']),
          R('Telefon ve fiyat', `<p>Telefon numaraları tek tek okunur. <b>0 = “oh”</b>, aynı iki rakam yan yanaysa <b>double</b> denir.</p>`, [['oh-five-three-two, double four, seven-one', '0532 44 71'], ['How much is the room?', 'Oda ne kadar?'], ['It is eighty-five euros a night.', 'Gecesi 85 avro.']]),
          WD([11, 12, 13, 14, 15, 16]),
          F('25 = twenty-___', 'five', '', ''),
          F('70 = ___', 'seventy', '', ''),
          M([['12', 'twelve'], ['20', 'twenty'], ['13', 'thirteen'], ['30', 'thirty'], ['100', 'one hundred']], 'Sayıyı yazılışıyla eşleştir'),
          O('Bu ne kadar?', 'How much is it?'),
          W('Telefon numaran ne?', 'What is your phone number?|What’s your phone number?'),
          W('Oda gecelik yüz avro.', 'The room is one hundred euros a night.|The room is a hundred euros a night.|The room is 100 euros a night.|It is one hundred euros a night.')
        ]
      },
      {
        id: 'u1l4', icon: '🙋', title: 'I am, You are', sub: 'Özne zamirleri ve “to be” (olumlu)', scene: 'book',
        vocab: [['I', 'ben', 'ay', '🙋'], ['you', 'sen; siz', 'yu', '👉'], ['he', 'o (erkek)', 'hii', '👨'], ['she', 'o (kadın)', 'şii', '👩'], ['it', 'o (eşya/hayvan)', 'it', '📦'], ['we', 'biz', 'vii', '👫'], ['they', 'onlar', 'dey', '👥'], ['student', 'öğrenci', 'styudınt', '🎓', 'I am a student.'], ['happy', 'mutlu', 'hepi', '😊', 'We are happy.'], ['tired', 'yorgun', 'tayırd', '😴', 'She is tired.'], ['from', '-den, -dan (memleket)', 'from', '📍', 'I am from Urfa.']],
        sent: [['I am a student.', 'Ben bir öğrenciyim.'], ['She is from Ankara.', 'O Ankaralı.'], ['We are happy.', 'Biz mutluyuz.'], ['It is cold today.', 'Bugün hava soğuk.']],
        summary: '<table class="t"><tr><td>I</td><td><b>am</b> (I’m)</td></tr><tr><td>he / she / it</td><td><b>is</b> (he’s, she’s, it’s)</td></tr><tr><td>you / we / they</td><td><b>are</b> (you’re, we’re, they’re)</td></tr></table>',
        steps: [
          R('Türkçedeki “-im, -sin, -dir” ekleri', `<p>Türkçede “öğrenci<b>yim</b>”, “yorgun<b>sun</b>”, “mutlu<b>yuz</b>” deriz. İngilizcede bu eklerin yerine <b>am / is / are</b> kelimeleri gelir. Buna <b>“to be” fiili</b> denir — İngilizcenin en önemli fiili!</p>
            <div class="rule">Özne + <b>am/is/are</b> + kelime</div>
            <table class="t"><tr><th>Özne</th><th>to be</th><th>Örnek</th><th>Türkçe</th></tr><tr><td>I</td><td><b>am</b></td><td>I am tired.</td><td>Yorgunum.</td></tr><tr><td>You</td><td><b>are</b></td><td>You are kind.</td><td>Naziksin.</td></tr><tr><td>He</td><td><b>is</b></td><td>He is a chef.</td><td>O bir aşçı.</td></tr><tr><td>She</td><td><b>is</b></td><td>She is happy.</td><td>O mutlu.</td></tr><tr><td>It</td><td><b>is</b></td><td>It is cold.</td><td>Hava soğuk.</td></tr><tr><td>We</td><td><b>are</b></td><td>We are students.</td><td>Biz öğrenciyiz.</td></tr><tr><td>They</td><td><b>are</b></td><td>They are from Urfa.</td><td>Onlar Urfalı.</td></tr></table>`, null, { scene: 'book', cap: 'Oku · yaz · öğren' }),
          WD([0, 1, 2, 3, 4, 5, 6]),
          R('Kısaltmalar (konuşmada çok kullanılır)', `<p>Konuşurken genelde kısaltırız. Sınavda iki şekil de doğrudur.</p><table class="t"><tr><th>Uzun</th><th>Kısa</th></tr><tr><td>I am</td><td>I’m</td></tr><tr><td>you are</td><td>you’re</td></tr><tr><td>he is / she is / it is</td><td>he’s / she’s / it’s</td></tr><tr><td>we are / they are</td><td>we’re / they’re</td></tr></table><div class="tip">Türkçede “o” tek kelimedir; İngilizcede erkek için <b>he</b>, kadın için <b>she</b>, eşya/hayvan için <b>it</b> kullanılır.</div>`, [['I’m a student.', 'Öğrenciyim.'], ['She’s from Ankara.', 'O Ankaralı.'], ['They’re happy.', 'Onlar mutlu.']]),
          WD([7, 8, 9, 10]),
          MC('I ___ a student.', ['am', 'is', 'are'], 'I ile her zaman <b>am</b>.', { full: 'I am a student.' }),
          MC('She ___ tired.', ['is', 'am', 'are'], 'he/she/it ile <b>is</b>.', { full: 'She is tired.' }),
          MC('They ___ from Urfa.', ['are', 'is', 'am'], 'you/we/they ile <b>are</b>.', { full: 'They are from Urfa.' }),
          F('We ___ happy.', 'are', '(am / is / are)', 'Biz mutluyuz.'),
          F('It ___ cold today.', 'is', '(am / is / are)', 'Bugün hava soğuk.'),
          F('You ___ my best friend.', 'are', '(am / is / are)', 'Sen benim en iyi arkadaşımsın.'),
          MC('“Ali” yerine hangi zamir gelir?', ['he', 'she', 'it'], 'Ali erkek ismi → <b>he</b>.'),
          MC('“The hotel” (otel) yerine hangi zamir gelir?', ['it', 'he', 'they'], 'Eşya/yer → <b>it</b>.'),
          M([['I', 'ben'], ['we', 'biz'], ['they', 'onlar'], ['she', 'o (kadın)'], ['it', 'o (eşya)']]),
          O('Ben Urfalıyım.', 'I am from Urfa.'),
          O('O bir öğrenci.', 'She is a student.', '', ['He is a student.']),
          W('Biz öğrenciyiz.', 'We are students.'),
          W('O (kadın) çok mutlu.', 'She is very happy.'),
          W('Onlar yorgun.', 'They are tired.')
        ]
      },
      {
        id: 'u1l5', icon: '❓', title: 'Are you…? I’m not…', sub: '“to be” olumsuz ve soru',
        vocab: [['yes', 'evet', 'yes', '✅'], ['no', 'hayır', 'nou', '❌'], ['not', 'değil', 'not', '🚫'], ['married', 'evli', 'merid', '💍'], ['single', 'bekâr; tek kişilik', 'singıl', '🧍'], ['busy', 'meşgul', 'bizi', '📞', 'I am busy now.'], ['ready', 'hazır', 'redi', '👌', 'Are you ready?'], ['here', 'burada', 'hiır', '📍'], ['open', 'açık', 'oupın', '🔓', 'Is the restaurant open?'], ['closed', 'kapalı', 'klouzd', '🔒']],
        sent: [['Are you ready? — Yes, I am.', 'Hazır mısın? — Evet, hazırım.'], ['I am not busy.', 'Meşgul değilim.'], ['Is the restaurant open? — No, it isn’t.', 'Restoran açık mı? — Hayır, değil.']],
        summary: '<p>Olumsuz: <b>am not / is not (isn’t) / are not (aren’t)</b>. Soru: fiil başa geçer → <b>Are you…? Is she…?</b> Kısa cevap: <b>Yes, I am. / No, she isn’t.</b></p>',
        steps: [
          R('Olumsuz: “değil”', `<div class="rule">Özne + am/is/are + <b>not</b></div><table class="t"><tr><th>Uzun</th><th>Kısa</th><th>Türkçe</th></tr><tr><td>I am not tired.</td><td>I’m not tired.</td><td>Yorgun değilim.</td></tr><tr><td>He is not here.</td><td>He isn’t here.</td><td>O burada değil.</td></tr><tr><td>We are not busy.</td><td>We aren’t busy.</td><td>Meşgul değiliz.</td></tr></table><div class="warn">“amn’t” diye bir kısaltma yok! Sadece <b>I’m not</b>.</div>`),
          WD(),
          R('Soru: yer değiştir!', `<p>Soru yapmak çok kolay: <b>am/is/are</b> öznenin <u>önüne</u> geçer.</p><div class="rule">You <b>are</b> ready. → <b>Are</b> you ready?<br>She <b>is</b> married. → <b>Is</b> she married?</div><p>Kısa cevaplar:</p><table class="t"><tr><th>Soru</th><th>Evet</th><th>Hayır</th></tr><tr><td>Are you ready?</td><td>Yes, I am.</td><td>No, I’m not.</td></tr><tr><td>Is he a chef?</td><td>Yes, he is.</td><td>No, he isn’t.</td></tr><tr><td>Are they here?</td><td>Yes, they are.</td><td>No, they aren’t.</td></tr></table><div class="warn">Evet cevabında kısaltma yapılmaz: <s>Yes, I’m.</s> ✗ → <b>Yes, I am.</b> ✓</div>`, [['Are you ready? — Yes, I am.', 'Hazır mısın? — Evet.'], ['Is the restaurant open? — No, it isn’t.', 'Restoran açık mı? — Hayır.']]),
          MC('___ you married?', ['Are', 'Is', 'Am'], '', { full: 'Are you married?' }),
          MC('Is she a teacher? — No, she ___.', ['isn’t', 'aren’t', 'not'], '', { full: 'No, she isn’t.' }),
          MC('Hangisi doğru?', ['Yes, I am.', 'Yes, I’m.', 'Yes, I is.']),
          F('I ___ not hungry.', 'am', '', 'Aç değilim.'),
          F('___ the museum open today?', 'Is', '', 'Müze bugün açık mı?'),
          F('They ___ (not) in the hotel.', 'are not|aren’t|arent', 'olumsuz', 'Onlar otelde değil.'),
          O('Hazır mısın?', 'Are you ready?'),
          O('O burada değil.', 'He is not here.', '', ['She is not here.', 'It is not here.']),
          W('Restoran açık mı?', 'Is the restaurant open?'),
          W('Ben meşgul değilim.', 'I am not busy.'),
          W('Onlar evli mi? — Evet, evliler.', 'Are they married? Yes, they are.|Are they married? — Yes, they are.')
        ]
      },
      {
        id: 'u1l6', icon: '👩‍🍳', title: 'Jobs: a chef, an engineer', sub: 'Meslekler, a / an',
        vocab: [['chef', 'şef aşçı', 'şef', '👨‍🍳', 'He is a chef.'], ['cook', 'aşçı', 'kuk', '🍳'], ['waiter', 'garson (erkek)', 'veytır', '🤵'], ['waitress', 'garson (kadın)', 'veytrıs', '💁‍♀️'], ['receptionist', 'resepsiyonist', 'risepşınist', '🛎'], ['travel agent', 'seyahat acentesi çalışanı', 'trevıl eycınt', '🧳'], ['tour guide', 'tur rehberi', 'tuır gayd', '🚩'], ['teacher', 'öğretmen', 'tiiçır', '👩‍🏫'], ['doctor', 'doktor', 'doktır', '🩺'], ['engineer', 'mühendis', 'encinir', '👷'], ['job', 'iş, meslek', 'cob', '💼', 'What is your job?'], ['airline', 'havayolu şirketi', 'eırlayn', '✈️']],
        sent: [['What do you do? — I am a cook.', 'Ne iş yapıyorsun? — Aşçıyım.'], ['She is an engineer.', 'O bir mühendis.'], ['He works for an airline.', 'O bir havayolu şirketinde çalışır.']],
        summary: '<p>Meslek söylerken <b>a/an</b> şart: I am <b>a</b> chef. / She is <b>an</b> engineer. Sesli harf <u>sesiyle</u> başlayan kelimeden önce <b>an</b>: an apple, an hour, <i>ama</i> a university.</p>',
        steps: [
          R('Turizm ve mutfakta meslekler', `<p>Kitabının ilk ünitesi <i>People in tourism</i> (Turizmde insanlar). Önce meslek isimlerini öğrenelim.</p>`, [['I am a chef.', 'Ben şefim.'], ['She is a receptionist.', 'O resepsiyonist.'], ['He is a tour guide.', 'O tur rehberi.'], ['They are waiters.', 'Onlar garson.']], { scene: 'kitchen', cap: 'Mutfak — tencere ve tava' }),
          WD(),
          R('a mı, an mı?', `<p>Türkçede “O <u>bir</u> aşçı” derken “bir”i atabiliriz; İngilizcede tekil meslekte <b>a/an</b> atlanmaz.</p><div class="rule"><b>a</b> + sessiz harf sesi: a chef, a waiter, a doctor<br><b>an</b> + sesli harf sesi (a, e, i, o, u): an engineer, an artist, an airline</div><div class="tip">Önemli olan <u>ses</u>: <b>an hour</b> (h okunmaz: “auır”), <b>a university</b> (“yu” diye başlar).</div><div class="warn">Çoğulda a/an kullanılmaz: They are <b>chefs</b>. (<s>a chefs</s>)</div>`, [['an engineer', 'bir mühendis'], ['a university', 'bir üniversite'], ['an hour', 'bir saat']]),
          MC('She is ___ engineer.', ['an', 'a', '—'], 'engineer sesli harfle (e) başlıyor → <b>an</b>.', { full: 'She is an engineer.' }),
          MC('He is ___ waiter.', ['a', 'an', '—'], '', { full: 'He is a waiter.' }),
          MC('It is ___ hour.', ['an', 'a', '—'], 'hour’da h okunmaz → sesli harf sesi → <b>an</b>.', { full: 'It is an hour.' }),
          MC('They are ___.', ['cooks', 'a cooks', 'a cook'], 'Çoğulda a/an yok.', { full: 'They are cooks.' }),
          R('Meslek sormak', `<div class="rule">What do you do? / What is your job? = Ne iş yapıyorsun?</div>`, [['What do you do?', 'Ne iş yapıyorsun?'], ['I’m a student. I study cookery.', 'Öğrenciyim. Aşçılık okuyorum.'], ['What’s her job? — She’s a travel agent.', 'Onun mesleği ne? — Seyahat acentesinde çalışıyor.']]),
          M([['chef', 'şef aşçı'], ['waiter', 'garson'], ['tour guide', 'tur rehberi'], ['receptionist', 'resepsiyonist'], ['travel agent', 'acente çalışanı']]),
          F('I am ___ cook.', 'a', '(a / an)'),
          F('He is ___ tour guide.', 'a', '(a / an)'),
          F('She is ___ airline pilot.', 'an', '(a / an)'),
          O('O bir resepsiyonist.', 'She is a receptionist.', '', ['He is a receptionist.']),
          O('Ne iş yapıyorsun?', 'What do you do?'),
          W('Ben bir aşçıyım.', 'I am a cook.|I am a chef.'),
          W('O (erkek) bir tur rehberi.', 'He is a tour guide.'),
          W('Onlar garson.', 'They are waiters.')
        ]
      },
      {
        id: 'u1l7', icon: '🏠', title: 'My, your, his, her', sub: 'İyelik sıfatları ve ’s',
        vocab: [['my', 'benim', 'may', '🙋'], ['your', 'senin; sizin', 'yor', '👉'], ['his', 'onun (erkek)', 'hiz', '👨'], ['her', 'onun (kadın)', 'hör', '👩'], ['its', 'onun (eşya)', 'its', '📦'], ['our', 'bizim', 'auır', '👫'], ['their', 'onların', 'deır', '👥'], ['family', 'aile', 'femili', '👨‍👩‍👧'], ['mother', 'anne', 'madır', '👩'], ['father', 'baba', 'faadır', '👨'], ['friend', 'arkadaş', 'frend', '🤝'], ['key', 'anahtar', 'kii', '🔑', 'Here is your key.']],
        sent: [['This is my friend. Her name is Zeynep.', 'Bu benim arkadaşım. Onun adı Zeynep.'], ['Here is your room key.', 'İşte oda anahtarınız.'], ['Ali’s mother is a teacher.', 'Ali’nin annesi öğretmen.']],
        summary: '<p>I→<b>my</b>, you→<b>your</b>, he→<b>his</b>, she→<b>her</b>, it→<b>its</b>, we→<b>our</b>, they→<b>their</b>. Sahiplik için isim + <b>’s</b>: Ali’s key.</p>',
        steps: [
          R('“Benim, senin, onun…”', `<p>Türkçede “kitab<b>ım</b>” deriz; İngilizcede ek yerine isimden <u>önce</u> bir kelime gelir.</p><table class="t"><tr><th>Özne</th><th>İyelik</th><th>Örnek</th></tr><tr><td>I</td><td><b>my</b></td><td>my name (adım)</td></tr><tr><td>you</td><td><b>your</b></td><td>your key (anahtarın)</td></tr><tr><td>he</td><td><b>his</b></td><td>his job (onun işi - erkek)</td></tr><tr><td>she</td><td><b>her</b></td><td>her family (onun ailesi - kadın)</td></tr><tr><td>it</td><td><b>its</b></td><td>its name (onun adı - eşya)</td></tr><tr><td>we</td><td><b>our</b></td><td>our hotel (otelimiz)</td></tr><tr><td>they</td><td><b>their</b></td><td>their room (odaları)</td></tr></table>`, [['my name', 'benim adım'], ['our hotel', 'bizim otelimiz'], ['their room', 'onların odası']]),
          WD(),
          R('İsim + ’s (sahiplik)', `<div class="rule">Ali<b>’s</b> key = Ali’nin anahtarı<br>the chef<b>’s</b> knife = şefin bıçağı</div><div class="tip">Türkçedeki “-nin/-nın” eki gibi düşün: sahip + ’s + sahip olunan.</div>`, [['Elif’s phone', 'Elif’in telefonu'], ['the hotel’s restaurant', 'otelin restoranı']]),
          MC('This is Ali. ___ job is a waiter.', ['His', 'Her', 'Its'], 'Ali erkek → <b>his</b>.', { full: 'His job is a waiter.' }),
          MC('This is Zeynep. ___ mother is a doctor.', ['Her', 'His', 'Their'], '', { full: 'Her mother is a doctor.' }),
          MC('We are in ___ room.', ['our', 'we', 'us'], '', { full: 'We are in our room.' }),
          F('They are students. ___ teacher is Mr Brown.', 'Their', '(they → ?)'),
          F('I am Elif. ___ surname is Kaya.', 'My', '(I → ?)'),
          F('Good evening, madam. Here is ___ key.', 'your', '(you → ?)'),
          M([['my', 'benim'], ['your', 'senin'], ['our', 'bizim'], ['their', 'onların'], ['her', 'onun (kadın)']]),
          O('Bu benim ailem.', 'This is my family.'),
          O('Ali’nin annesi bir öğretmen.', 'Ali’s mother is a teacher.'),
          W('Onun (kadın) adı Zeynep.', 'Her name is Zeynep.'),
          W('İşte anahtarınız.', 'Here is your key.|Here’s your key.'),
          W('Bizim otelimiz çok güzel.', 'Our hotel is very beautiful.|Our hotel is very nice.|Our hotel is very lovely.')
        ]
      },
      {
        id: 'u1l8', icon: '👉', title: 'This, that & plurals', sub: 'Bu, şu ve çoğul isimler',
        vocab: [['this', 'bu', 'dis', '👇'], ['that', 'şu, o', 'det', '👉'], ['these', 'bunlar', 'diiz', '👇👇'], ['those', 'şunlar', 'douz', '👉👉'], ['room', 'oda', 'ruum', '🛏'], ['bag', 'çanta', 'beg', '👜'], ['ticket', 'bilet', 'tikıt', '🎫'], ['knife', 'bıçak', 'nayf', '🔪'], ['tomato', 'domates', 'tımaatou', '🍅'], ['child', 'çocuk', 'çayld', '🧒'], ['person', 'kişi', 'pörsın', '🧑'], ['woman', 'kadın', 'vumın', '👩'], ['man', 'adam, erkek', 'men', '👨']],
        sent: [['These are your tickets.', 'Bunlar sizin biletleriniz.'], ['Is that your bag?', 'Şu senin çantan mı?'], ['There are two children and three women.', 'İki çocuk ve üç kadın var.']],
        summary: '<p>Yakın: <b>this</b> (tekil) / <b>these</b> (çoğul). Uzak: <b>that</b> / <b>those</b>. Çoğul: genelde <b>-s</b> (rooms), -s/-sh/-ch/-x/-o sonrası <b>-es</b> (tomatoes), sessiz+y → <b>-ies</b> (cities), düzensizler: man→men, woman→women, child→children, person→people, knife→knives.</p>',
        steps: [
          R('Yakın ve uzak', `<table class="t"><tr><th></th><th>Tekil</th><th>Çoğul</th></tr><tr><td>Yakın 👇</td><td><b>this</b> bag</td><td><b>these</b> bags</td></tr><tr><td>Uzak 👉</td><td><b>that</b> bag</td><td><b>those</b> bags</td></tr></table>`, [['This is my room.', 'Burası benim odam.'], ['That is the restaurant.', 'Şurası restoran.'], ['These are your tickets.', 'Bunlar biletleriniz.'], ['Are those your bags?', 'Şunlar sizin çantalarınız mı?']]),
          WD(),
          R('Çoğul yapma kuralları', `<table class="t"><tr><th>Kural</th><th>Örnek</th></tr><tr><td>Çoğu isim: <b>+s</b></td><td>room → rooms, bag → bags</td></tr><tr><td>-s, -ss, -sh, -ch, -x, -o: <b>+es</b></td><td>bus → buses, dish → dishes, box → boxes, tomato → tomatoes, potato → potatoes</td></tr><tr><td>sessiz harf + y: <b>y → ies</b></td><td>city → cities, country → countries (ama day → days)</td></tr><tr><td>-f / -fe: <b>→ ves</b></td><td>knife → knives, shelf → shelves</td></tr><tr><td><b>Düzensiz</b></td><td>man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth</td></tr></table>`),
          MC('“dish” (tabak) kelimesinin çoğulu?', ['dishes', 'dishs', 'dishies']),
          MC('“child” kelimesinin çoğulu?', ['children', 'childs', 'childes']),
          MC('“city” kelimesinin çoğulu?', ['cities', 'citys', 'cityes']),
          MC('___ are my friends. (yakındakiler)', ['These', 'This', 'That'], '', { full: 'These are my friends.' }),
          F('one knife → two ___', 'knives'),
          F('one person → three ___', 'people|persons', 'düzensiz'),
          F('one tomato → five ___', 'tomatoes'),
          F('___ is my bag. (uzaktaki, tekil)', 'That'),
          M([['this', 'bu'], ['these', 'bunlar'], ['that', 'şu'], ['those', 'şunlar'], ['people', 'insanlar']]),
          O('Bunlar sizin biletleriniz.', 'These are your tickets.'),
          W('Şu senin çantan mı?', 'Is that your bag?'),
          W('Burası bizim restoranımız.', 'This is our restaurant.')
        ]
      }
    ]
  });
})();
