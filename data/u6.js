// Ünite 6 — Otelcilik (kitap: Hotel facilities 1-2, Telephone enquiries, Checking in, Complaints)
(function () {
  const { R, WD, MC, LI, F, O, M, W, unit } = H;
  unit({
    id: 'u6', num: 'VI', title: 'Otelde İngilizce', tr: 'Karşılaştırma, going to, telefon, check-in (if/when), şikâyet', icon: '🏨',
    open: [
      { q: 'Compare two hotels or two restaurants you know. Write 4–5 sentences.', tr: 'Bildiğin iki oteli ya da restoranı karşılaştır (4–5 cümle).', model: 'The Grand Hotel is bigger than the Park Hotel. The Park Hotel is cheaper, but its rooms are smaller. The Grand Hotel has better facilities: it has a swimming pool and a gym. I think the Grand Hotel is the most comfortable hotel in the city.', tips: '-er than / more … than / better / the most …' },
      { q: 'A guest complains: “My room is dirty and the air-conditioning doesn’t work.” Write the receptionist’s answer.', tr: 'Misafir şikâyet ediyor: oda kirli, klima çalışmıyor. Resepsiyonistin cevabını yaz.', model: 'I’m terribly sorry, sir. I do apologize. I’ll send someone to clean your room immediately, and I’ll ask the technician to check the air-conditioning. If you like, we can give you another room. It won’t happen again.', tips: 'I’m terribly sorry / I do apologize / I’ll … / It won’t happen again.' },
      { q: 'What are you going to do after you graduate? Write 4 sentences with “going to”.', tr: 'Mezun olunca ne yapacaksın? going to ile 4 cümle.', model: 'After I graduate, I am going to work in a big hotel kitchen. I’m going to learn Italian and French cuisine. I’m going to save money. One day I am going to open my own restaurant.', tips: 'am/is/are going to + fiil' }
    ],
    lessons: [
      {
        id: 'u6l1', icon: '⭐', title: 'Bigger, Better, The Best', sub: 'Karşılaştırma ve üstünlük (Hotel facilities)', scene: 'hotel',
        vocab: [['big', 'büyük', 'big', '🐘'], ['small', 'küçük', 'smool', '🐭'], ['cheap', 'ucuz', 'çiip', '💸'], ['expensive', 'pahalı', 'ikspensiv', '💎'], ['comfortable', 'rahat, konforlu', 'kamftıbıl', '🛋'], ['luxurious', 'lüks', 'lagjuıriıs', '👑'], ['good → better → best', 'iyi → daha iyi → en iyi', 'gud, betır, best', '🏆'], ['bad → worse → worst', 'kötü → daha kötü → en kötü', 'bed, vörs, vörst', '👎'], ['facilities', 'olanaklar, tesisler', 'fısilitiz', '🏊'], ['air-conditioning', 'klima', 'eır kındişıning', '❄️'], ['view', 'manzara', 'vyuu', '🌅', 'a room with a sea view'], ['quiet', 'sessiz', 'kuayıt', '🤫'], ['noisy', 'gürültülü', 'noyzi', '📢']],
        sent: [['The Alexander has better facilities than the Apollo.', 'Alexander’in olanakları Apollo’dan daha iyi.'], ['This hotel is cheaper than that one.', 'Bu otel şundan daha ucuz.'], ['It is one of the most luxurious hotels in the world.', 'Dünyanın en lüks otellerinden biri.'], ['All rooms have air-conditioning and a mini-bar.', 'Bütün odalarda klima ve mini bar var.']],
        summary: '<p>Kısa sıfat: <b>-er than</b> / <b>the -est</b> (cheap → cheaper → the cheapest; big → bigger; easy → easier). Uzun sıfat: <b>more … than</b> / <b>the most …</b> (more comfortable, the most luxurious). Düzensiz: good → better → the best; bad → worse → the worst; far → further.</p>',
        steps: [
          R('Karşılaştırma (comparative)', `<table class="t"><tr><th>Sıfat</th><th>Kural</th><th>Örnek</th></tr><tr><td>Tek heceli</td><td>+ <b>er</b> than</td><td>cheap → cheap<b>er</b> than</td></tr><tr><td>Sesli+sessiz ile biten tek heceli</td><td>harf çift + er</td><td>big → big<b>ger</b>, hot → hot<b>ter</b></td></tr><tr><td>-y ile biten</td><td>y → <b>ier</b></td><td>easy → eas<b>ier</b>, noisy → nois<b>ier</b></td></tr><tr><td>Uzun (2+ hece)</td><td><b>more</b> … than</td><td><b>more</b> comfortable than</td></tr><tr><td>Düzensiz</td><td>—</td><td>good → <b>better</b>, bad → <b>worse</b></td></tr></table>`, [['The Grand is bigger than the Park.', 'Grand, Park’tan daha büyük.'], ['This room is more expensive than that one.', 'Bu oda şundan daha pahalı.'], ['The food here is better than at home.', 'Buradaki yemek evdekinden daha iyi.']], { scene: 'hotel', cap: 'Otel — ışıklar yanıp sönüyor' }),
          WD(),
          R('En … (superlative)', `<table class="t"><tr><th>Sıfat</th><th>Karşılaştırma</th><th>Üstünlük</th></tr><tr><td>cheap</td><td>cheaper</td><td><b>the cheapest</b></td></tr><tr><td>big</td><td>bigger</td><td><b>the biggest</b></td></tr><tr><td>easy</td><td>easier</td><td><b>the easiest</b></td></tr><tr><td>luxurious</td><td>more luxurious</td><td><b>the most luxurious</b></td></tr><tr><td>good / bad</td><td>better / worse</td><td><b>the best / the worst</b></td></tr></table><div class="tip">Kalıp: <b>one of the most … + çoğul isim</b> → one of the most luxurious hotel<b>s</b> in the world.</div>`, [['Acapulco is Mexico’s most glamorous resort.', 'Acapulco Meksika’nın en göz alıcı tatil yeri.'], ['This is the best restaurant in town.', 'Burası şehrin en iyi restoranı.']]),
          MC('The Hilton is ___ than the Ibis.', ['bigger', 'more big', 'biger'], '', { full: 'The Hilton is bigger than the Ibis.' }),
          MC('This room is ___ than the other one.', ['more comfortable', 'comfortabler', 'most comfortable'], '', { full: 'This room is more comfortable than the other one.' }),
          MC('It’s the ___ hotel in the city.', ['best', 'better', 'goodest'], '', { full: 'It is the best hotel in the city.' }),
          MC('Our kitchen is ___ than yours.', ['noisier', 'more noisy', 'noisyer'], '', { full: 'Our kitchen is noisier than yours.' }),
          F('Antalya is ___ (hot) than Istanbul in summer.', 'hotter'),
          F('This is the ___ (expensive) room in the hotel.', 'most expensive'),
          F('The weather today is ___ (bad) than yesterday.', 'worse'),
          F('Turkey is bigger ___ Portugal.', 'than'),
          M([['cheap', 'ucuz'], ['expensive', 'pahalı'], ['quiet', 'sessiz'], ['noisy', 'gürültülü'], ['view', 'manzara']]),
          O('Bu otel şundan daha ucuz.', 'This hotel is cheaper than that one.'),
          W('Bu oda şundan daha büyük.', 'This room is bigger than that one.|This room is bigger than that room.'),
          W('Burası şehrin en iyi restoranı.', 'This is the best restaurant in the city.|This is the best restaurant in town.|This is the best restaurant in the town.'),
          W('Bütün odalarda klima var.', 'All rooms have air-conditioning.|All the rooms have air-conditioning.|There is air-conditioning in all rooms.|All rooms have air conditioning.')
        ]
      },
      {
        id: 'u6l2', icon: '🗓', title: 'Going to', sub: 'Planlar ve niyetler, oda tipleri (Hotel facilities 2)', scene: 'tl_future',
        vocab: [['going to', '-ecek (plan)', 'gouing tu', '🗓'], ['plan', 'plan; planlamak', 'plen', '📝'], ['single room', 'tek kişilik oda', 'singıl ruum', '🛏'], ['double room', 'çift kişilik oda (tek büyük yatak)', 'dabıl ruum', '🛏🛏'], ['twin room', 'iki ayrı yataklı oda', 'tvin ruum', '🛏|🛏'], ['suite', 'süit', 'sviit', '👑'], ['balcony', 'balkon', 'belkıni', '🌇'], ['extension', 'ek bina', 'ikstenşın', '🏗'], ['season', 'sezon', 'siizın', '🌞'], ['build', 'inşa etmek', 'bild', '🏗'], ['next year', 'gelecek yıl', 'nekst yiır', '➡️'], ['tonight', 'bu gece', 'tınayt', '🌙']],
        sent: [['At the end of this season we’re going to start building an extension.', 'Bu sezonun sonunda ek bina inşa etmeye başlayacağız.'], ['I’m going to open my own restaurant.', 'Kendi restoranımı açacağım.'], ['Are you going to stay in a double room?', 'Çift kişilik odada mı kalacaksınız?'], ['She isn’t going to work tomorrow.', 'Yarın çalışmayacak.']],
        summary: '<p><b>am/is/are + going to + fiil</b> = önceden karar verilmiş plan, niyet. Olumsuz: I’m not going to… Soru: Are you going to…? Oda tipleri: single, double, twin, suite, family room.</p>',
        steps: [
          R('Gelecek planları', `<div class="rule">Özne + <b>am/is/are going to</b> + fiil (yalın)</div><table class="t"><tr><th>Olumlu</th><th>Olumsuz</th><th>Soru</th></tr><tr><td>I’m going to cook.</td><td>I’m not going to cook.</td><td>Am I going to cook?</td></tr><tr><td>She’s going to travel.</td><td>She isn’t going to travel.</td><td>Is she going to travel?</td></tr><tr><td>We’re going to build.</td><td>We aren’t going to build.</td><td>Are we going to build?</td></tr></table><p>Kitaptaki otel müdürü planlarını anlatıyor: “Sezon sonunda ek bina yapmaya başlayacağız; su sporları kulübüyle anlaşma yapmaya çalışacağız.”</p>`, [['We’re going to start building an extension.', 'Ek bina yapmaya başlayacağız.'], ['We’re going to try to negotiate a deal with the watersports club.', 'Su sporları kulübüyle anlaşma yapmaya çalışacağız.']], { scene: 'tl_future', cap: 'Gelecek: plan' }),
          WD(),
          R('Oda tipleri', `<table class="t"><tr><th>Oda</th><th>Açıklama</th></tr><tr><td>single room</td><td>tek kişilik</td></tr><tr><td>double room</td><td>iki kişilik, <b>tek büyük</b> yatak</td></tr><tr><td>twin room</td><td>iki kişilik, <b>iki ayrı</b> yatak</td></tr><tr><td>family room</td><td>aile odası</td></tr><tr><td>suite</td><td>süit (oturma odalı lüks oda)</td></tr><tr><td>interconnecting rooms</td><td>aralarında kapı olan odalar</td></tr></table>`),
          MC('I ___ visit my grandmother tomorrow.', ['am going to', 'going to', 'am go to'], '', { full: 'I am going to visit my grandmother tomorrow.' }),
          MC('Two friends want two separate beds. Which room?', ['a twin room', 'a double room', 'a single room']),
          MC('___ they going to open a new restaurant?', ['Are', 'Is', 'Do'], '', { full: 'Are they going to open a new restaurant?' }),
          F('She ___ going to study abroad next year.', 'is'),
          F('We are going to ___ (build) a new kitchen.', 'build'),
          F('I’m ___ going to eat fast food any more.', 'not'),
          M([['single room', 'tek kişilik oda'], ['twin room', 'iki ayrı yataklı oda'], ['suite', 'süit'], ['balcony', 'balkon'], ['season', 'sezon']]),
          O('Kendi restoranımı açacağım.', 'I am going to open my own restaurant.'),
          W('Yarın çalışmayacağım.', 'I am not going to work tomorrow.|I’m not going to work tomorrow.'),
          W('Gelecek yıl İtalyanca öğreneceğim.', 'I am going to learn Italian next year.|Next year I am going to learn Italian.'),
          W('Çift kişilik odada mı kalacaksınız?', 'Are you going to stay in a double room?')
        ]
      },
      {
        id: 'u6l3', icon: '📞', title: 'On the Phone', sub: 'Telefonda rezervasyon ve mesaj (Telephone enquiries)',
        vocab: [['call', 'aramak (telefon)', 'kool', '📞'], ['hold (the line)', 'hatta beklemek', 'hould', '⏳', 'Will you hold?'], ['busy (line)', 'meşgul (hat)', 'bizi', '📵'], ['message', 'mesaj', 'mesic', '💬', 'Can I take a message?'], ['put through', 'bağlamak (telefon)', 'put thruu', '🔌'], ['extension', 'dahili hat', 'ikstenşın', '☎️'], ['call back', 'geri aramak', 'kool bek', '🔁'], ['check', 'kontrol etmek', 'çek', '✔️'], ['availability', 'müsaitlik', 'ıveylıbiliti', '📅'], ['speak to', 'ile konuşmak', 'spiik tu', '🗣'], ['I’ll', 'ben … -eceğim (anlık karar)', 'ayl', '🙋']],
        sent: [['Good morning, Grand Hotel. How can I help you?', 'Günaydın, Grand Otel. Nasıl yardımcı olabilirim?'], ['I’m afraid she isn’t here at the moment. Can I take a message?', 'Maalesef şu an burada değil. Mesaj alabilir miyim?'], ['The line’s busy at the moment. Will you hold?', 'Hat şu an meşgul. Bekler misiniz?'], ['I’ll just check that for you.', 'Hemen sizin için kontrol edeyim.'], ['That’s a single room for four nights from 10 August.', 'Yani 10 Ağustos’tan itibaren dört gece tek kişilik oda.']],
        summary: '<p>Telefon kalıpları: <b>How can I help you? / Who’s calling, please? / Can I take a message? / Will you hold? / I’ll put you through. / I’ll call you back.</b> <b>I’ll</b> (will) = konuşma anında verilen karar/teklif.</p>',
        steps: [
          R('Resepsiyonda telefon', ``, [['Receptionist: Good morning, Grand Hotel. How can I help you?', 'Günaydın, Grand Otel. Nasıl yardımcı olabilirim?'], ['Caller: I’d like to book a room for next week.', 'Gelecek hafta için oda ayırtmak istiyorum.'], ['Receptionist: Certainly. What dates, please?', 'Tabii. Hangi tarihler?'], ['Caller: From the tenth to the fourteenth of August.', '10’undan 14 Ağustos’a kadar.'], ['Receptionist: I’ll just check our availability… Yes, we have a single room.', 'Müsaitliğe hemen bakayım… Evet, tek kişilik odamız var.'], ['Receptionist: Can I have your name, please?', 'Adınızı alabilir miyim lütfen?'], ['Receptionist: So that’s a single room for four nights from 10 August.', 'Yani 10 Ağustos’tan itibaren dört gece tek kişilik oda.']]),
          WD(),
          R('Kişi yoksa', `<table class="t"><tr><th>Kalıp</th><th>Anlam</th></tr><tr><td>Who’s calling, please?</td><td>Kim arıyor?</td></tr><tr><td>I’ll put you through.</td><td>Sizi bağlıyorum.</td></tr><tr><td>The line’s busy. Will you hold?</td><td>Hat meşgul. Bekler misiniz?</td></tr><tr><td>I’m afraid he isn’t here. Can I take a message?</td><td>Maalesef burada değil. Mesaj alayım mı?</td></tr><tr><td>Could you ask her to call me back?</td><td>Beni geri aramasını söyler misiniz?</td></tr></table><div class="tip"><b>I’ll</b> + fiil: o an verilen karar/teklif → “I’ll check.” (Bakayım.) “I’ll call you back.” (Sizi geri ararım.)</div>`),
          LI('Can I take a message?', ['Mesaj alabilir miyim?', 'Mesajınızı okudum.', 'Mesaj atar mısınız?']),
          MC('“Bekler misiniz?” (telefonda)', ['Will you hold?', 'Will you wait me?', 'Do you hold?']),
          MC('“Sizi bağlıyorum.”', ['I’ll put you through.', 'I’ll take you.', 'I connect you now.']),
          F('I’m afraid she isn’t here. Can I ___ a message?', 'take'),
          F('The line is ___ at the moment.', 'busy|engaged'),
          F('I’ll ___ you back in ten minutes.', 'call|phone|ring'),
          M([['hold', 'hatta beklemek'], ['message', 'mesaj'], ['call back', 'geri aramak'], ['check', 'kontrol etmek'], ['extension', 'dahili hat']]),
          O('Nasıl yardımcı olabilirim?', 'How can I help you?'),
          W('Kim arıyor lütfen?', 'Who is calling, please?|Who’s calling, please?|Who is calling please?'),
          W('Maalesef şu an burada değil.', 'I am afraid she is not here at the moment.|I’m afraid he isn’t here at the moment.|I am afraid he is not here at the moment.|I’m afraid she isn’t here at the moment.|I’m afraid he is not here at the moment.|I’m afraid she is not here at the moment.'),
          W('Hemen kontrol edeyim.', 'I’ll just check.|I will just check.|I’ll check.|I will check.')
        ]
      },
      {
        id: 'u6l4', icon: '🛎', title: 'Checking In: If & When', sub: 'Otele giriş, if ve when cümleleri (Checking in)',
        vocab: [['check in', 'otele giriş yapmak', 'çek in', '🛎'], ['check out', 'otelden çıkış yapmak', 'çek aut', '🚪'], ['register', 'kayıt olmak', 'recistır', '📝'], ['form', 'form', 'foorm', '📄', 'Could you fill in this form?'], ['fill in', 'doldurmak (form)', 'fil in', '✍️'], ['sign', 'imzalamak', 'sayn', '✒️'], ['room service', 'oda servisi', 'ruum sörvis', '🛎'], ['porter', 'bellboy, hamal', 'poortır', '🧳'], ['lift', 'asansör', 'lift', '🛗'], ['stay', 'konaklama; kalmak', 'stey', '🏨', 'Have a pleasant stay.'], ['if', 'eğer', 'if', '❓'], ['when', '-dığında', 'ven', '⏰']],
        sent: [['Would you like dinner tonight?', 'Bu akşam yemek ister misiniz?'], ['Could you fill in this form and sign here, please?', 'Bu formu doldurup buraya imzalar mısınız?'], ['Can you ask him to call me when he arrives?', 'Geldiğinde beni aramasını söyler misiniz?'], ['If you want something to eat later, just call room service.', 'Daha sonra bir şey yemek isterseniz oda servisini arayın.'], ['Have a pleasant stay, sir.', 'İyi konaklamalar efendim.']],
        summary: '<p><b>if</b> = eğer (belki olur): If you need anything, call me. <b>when</b> = olunca (kesin olacak): Call me when he arrives. İkisinde de if/when’li kısım <b>Present Simple</b> olur, gelecek anlamında bile: <s>when he will arrive</s> ✗.</p>',
        steps: [
          R('Misafiri karşılamak', ``, [['Good evening. Welcome to the Grand Hotel.', 'İyi akşamlar. Grand Otel’e hoş geldiniz.'], ['Have you got a reservation?', 'Rezervasyonunuz var mı?'], ['Could you fill in this form, please?', 'Bu formu doldurur musunuz lütfen?'], ['Here is your key. Your room is on the third floor.', 'İşte anahtarınız. Odanız üçüncü katta.'], ['The porter will take your luggage.', 'Görevli bavullarınızı götürecek.'], ['Breakfast is from seven to ten in the restaurant.', 'Kahvaltı restoranda yediden ona kadar.'], ['Have a pleasant stay!', 'İyi konaklamalar!']], { scene: 'hotel' }),
          WD(),
          R('if ve when', `<table class="t"><tr><th></th><th>Anlam</th><th>Örnek</th></tr><tr><td><b>if</b></td><td>eğer (olabilir de, olmayabilir de)</td><td><b>If</b> you need anything, call reception.</td></tr><tr><td><b>when</b></td><td>-dığında (kesin olacak)</td><td>Please call me <b>when</b> he arrives.</td></tr></table><div class="rule">if / when + <b>Present Simple</b>, diğer kısım: emir / will / can<br>If it <b>rains</b>, we <b>will stay</b> in the hotel.</div><div class="warn"><s>When he will arrive</s> ✗ → When he <b>arrives</b> ✓</div>`),
          MC('Call me when she ___.', ['arrives', 'will arrive', 'arrived'], '', { full: 'Call me when she arrives.' }),
          MC('If you ___ hungry, call room service.', ['are', 'will be', 'were'], '', { full: 'If you are hungry, call room service.' }),
          MC('Check-out’ta ayrılan misafir:', ['I’d like to check out, please.', 'I’d like to check in out.', 'I want go out check.']),
          F('If it ___ (rain), we will stay inside.', 'rains'),
          F('Could you ___ in this form, please?', 'fill'),
          F('I will tell him ___ he comes back.', 'when'),
          M([['check in', 'giriş yapmak'], ['check out', 'çıkış yapmak'], ['sign', 'imzalamak'], ['lift', 'asansör'], ['porter', 'bellboy']]),
          O('Bu formu doldurur musunuz lütfen?', 'Could you fill in this form, please?'),
          W('İyi konaklamalar!', 'Have a pleasant stay!|Have a nice stay!|Enjoy your stay!|Have a good stay!'),
          W('Bir şeye ihtiyacınız olursa resepsiyonu arayın.', 'If you need anything, call reception.|If you need anything, please call reception.|If you need something, call reception.|Call reception if you need anything.'),
          W('Geldiğinde beni aramasını söyler misiniz?', 'Can you ask him to call me when he arrives?|Could you ask him to call me when he arrives?|Can you ask her to call me when she arrives?|Could you ask her to call me when she arrives?')
        ]
      },
      {
        id: 'u6l5', icon: '🙇', title: 'Complaints & Apologies', sub: 'Şikâyetler ve özür (Complaints)',
        vocab: [['complain', 'şikâyet etmek', 'kımpleyn', '😠'], ['complaint', 'şikâyet', 'kımpleynt', '📢'], ['apologize', 'özür dilemek', 'ıpolıcayz', '🙇'], ['sorry', 'üzgünüm, pardon', 'sori', '😔'], ['dirty', 'kirli', 'dörti', '🧽'], ['broken', 'bozuk, kırık', 'broukın', '🔧'], ['work (machine)', 'çalışmak (alet)', 'vörk', '⚙️', 'The shower doesn’t work.'], ['immediately', 'hemen', 'imiidiıtli', '⚡'], ['ensure', 'sağlamak, garanti etmek', 'inşuır', '✅'], ['assistance', 'yardım', 'ısistıns', '🤝'], ['inconvenience', 'rahatsızlık', 'inkınviiniıns', '😣'], ['cold (food)', 'soğuk (yemek)', 'kould', '🥶']],
        sent: [['I’m terribly sorry, sir.', 'Çok özür dilerim efendim.'], ['I do apologize, madam.', 'Gerçekten özür dilerim hanımefendi.'], ['How can I be of assistance?', 'Size nasıl yardımcı olabilirim?'], ['I will ensure it doesn’t happen again.', 'Bunun bir daha olmamasını sağlayacağım.'], ['The air-conditioning in my room doesn’t work.', 'Odamdaki klima çalışmıyor.']],
        summary: '<p>Şikâyet: <b>I’m afraid there’s a problem with… / The … doesn’t work. / My soup is cold.</b> Özür: <b>I’m (terribly) sorry. / I do apologize.</b> Çözüm: <b>I’ll … immediately. / It won’t happen again.</b> Müşteri her zaman haklıdır: sakin, kibar, çözüm odaklı ol.</p>',
        steps: [
          R('“Müşteri her zaman haklıdır”', `<p>Kitabın <i>Complaints</i> ünitesi bu sözle başlar. Şikâyete cevap 3 adımdır: <b>1) özür dile 2) çözüm sun 3) güvence ver.</b></p>`, [['Guest: Excuse me. I’m afraid my soup is cold.', 'Affedersiniz. Maalesef çorbam soğuk.'], ['Waiter: I’m terribly sorry, madam. I’ll bring you another one immediately.', 'Çok özür dilerim hanımefendi. Hemen başka bir tane getiriyorum.'], ['Guest: And the shower in my room doesn’t work.', 'Bir de odamdaki duş çalışmıyor.'], ['Manager: I do apologize. I’ll send someone to fix it right away.', 'Gerçekten özür dilerim. Hemen tamir etmesi için birini göndereceğim.'], ['Manager: I will ensure it doesn’t happen again.', 'Bir daha olmamasını sağlayacağım.']], { scene: 'heart', cap: 'Kibarlık kalpten' }),
          WD(),
          R('Özür dereceleri', `<table class="t"><tr><th>Kalıp</th><th>Ton</th></tr><tr><td>Sorry.</td><td>günlük, hafif</td></tr><tr><td>I’m very / terribly sorry.</td><td>güçlü</td></tr><tr><td>I do apologize.</td><td>resmî, çok kibar</td></tr><tr><td>Please accept our apologies for the inconvenience.</td><td>yazılı, mektup</td></tr></table>`),
          MC('En resmî özür hangisi?', ['Please accept our apologies for the inconvenience.', 'Sorry.', 'Oops!']),
          MC('“Odamdaki klima çalışmıyor.”', ['The air-conditioning in my room doesn’t work.', 'The air-conditioning in my room isn’t working it.', 'My room air-conditioning not work.']),
          LI('I’m terribly sorry, sir.', ['Çok özür dilerim efendim.', 'Çok korktum efendim.', 'Çok yoruldum efendim.']),
          F('I do ___, madam. It won’t happen again.', 'apologize|apologise'),
          F('I’ll send someone to fix it ___. (hemen)', 'immediately|right away|now'),
          F('The TV in my room ___ work.', 'doesn’t|does not|doesnt'),
          M([['dirty', 'kirli'], ['broken', 'bozuk'], ['complaint', 'şikâyet'], ['immediately', 'hemen'], ['apologize', 'özür dilemek']]),
          O('Bunun bir daha olmamasını sağlayacağım.', 'I will ensure it doesn’t happen again.'),
          W('Çok özür dilerim efendim.', 'I am terribly sorry, sir.|I’m very sorry, sir.|I am very sorry, sir.|I’m terribly sorry, sir.|I’m so sorry, sir.'),
          W('Maalesef odam kirli.', 'I am afraid my room is dirty.|I’m afraid my room is dirty.'),
          W('Hemen size başka bir oda vereceğim.', 'I will give you another room immediately.|I’ll give you another room immediately.|I’ll give you another room right away.|I will give you another room right away.')
        ]
      }
    ]
  });
})();
