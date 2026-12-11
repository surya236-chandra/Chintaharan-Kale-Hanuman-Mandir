(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919610666669';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Safe storage helpers (works even under strict file:// policies) ---------- */
  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  function writeStorage(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      /* ignore */
    }
  }

  /* ---------- Bilingual Dictionary (Hindi & English) ---------- */
  var TRANSLATIONS = {
    hi: {
      // Meta & Chrome
      'skip.link': 'मुख्य सामग्री पर जाएँ',
      'brand.kicker': 'जय श्री राम',
      'brand.title': 'चिंताहरण काले हनुमान मंदिर',
      'nav.home': 'होम',
      'nav.about': 'हमारे बारे में',
      'nav.services': 'सेवाएं',
      'nav.contact': 'संपर्क करें',
      'nav.book': 'दर्शन बुक करें',
      'aria.theme': 'डार्क या लाइट मोड बदलें',
      'aria.menu': 'मेनू खोलें',
      'aria.top': 'ऊपर जाएँ',
      'aria.map': 'Google Maps पर मंदिर देखें',
      'aria.call': 'मंदिर को कॉल करें',
      'aria.wa': 'व्हाट्सएप पर संदेश भेजें',
      'aria.close': 'बंद करें',

      // Page Titles
      'title.home': 'श्री चिंताहरण काले हनुमान जी मंदिर | मानसरोवर, जयपुर — आधिकारिक वेबसाइट',
      'title.about': 'हमारे बारे में एवं मंदिर इतिहास | श्री चिंताहरण काले हनुमान जी मंदिर, जयपुर',
      'title.contact': 'संपर्क एवं ऑनलाइन बुकिंग | श्री चिंताहरण काले हनुमान जी मंदिर, जयपुर',

      // Home Hero
      'hero.kicker': 'जय श्री राम',
      'hero.title': 'श्री चिंताहरण काले<br class="sm-br"> हनुमान जी मंदिर',
      'hero.desc': 'चमत्कारी श्री चिंताहरण काले हनुमान जी मंदिर, मानसरोवर (जयपुर) में आप सभी भक्तों का हार्दिक स्वागत है। यहाँ श्रद्धा, भक्ति और सेवा के भाव से हर भक्त की चिंता का निवारण होता है।',
      'hero.cta.address': 'मंदिर का पता',
      'hero.cta.booking': 'ऑनलाइन बुकिंग',
      'hero.cta.about': 'मंदिर का इतिहास जानें',
      'hero.badge.token': 'निःशुल्क टोकन',
      'hero.badge.video': 'ऑनलाइन वीडियो कॉल दर्शन',
      'hero.badge.days': 'मंगल • गुरु • शनि विशेष समाधान',
      'hero.imgAlt': 'श्री चिंताहरण काले हनुमान जी — मानसरोवर, जयपुर',
      'hero.darshanCaption': 'श्री चिंताहरण काले हनुमान जी — पावन दर्शन',

      // Home Overview
      'home.intro.eyebrow': 'पावन मंदिर परिचय',
      'home.intro.title': '300 वर्षों की पावन परंपरा, आस्था और समाधान का धाम',
      'home.intro.p1': 'चमत्कारी <strong>श्री चिंताहरण काले हनुमान जी मंदिर</strong> में भगवान हनुमान जी का अत्यंत प्राचीन विग्रह विराजमान है, जो पवित्र <strong>शालिग्राम शिला</strong> पर अंकित है। लगभग 300 वर्ष पूर्व हमारे पूर्वज हरियाणा के नारनौल क्षेत्र से राजस्थान के कालाडेरा आए और जयपुर स्थापना के समय त्रिपोलिया बाजार स्थित "हनुमान जी का रास्ता" में इस दिव्य विग्रह की स्थापना हुई।',
      'home.intro.p2': 'सन् 2005 के आसपास प्रभु की असीम कृपा से मानसरोवर, जयपुर में यह पावन धाम स्थापित हुआ। बाद में गया क्षेत्र से लाए गए दुर्लभ <strong>कसौटी पत्थर</strong> से एक विशाल विग्रह का निर्माण हुआ, जिसकी प्राण-प्रतिष्ठा त्रिवेणी धाम के पूज्य आचार्य ब्रह्मपीठाधीश्वर <strong>श्री खोजी जी महाराज</strong> द्वारा संपन्न हुई।',
      'home.intro.p3': 'यहाँ कई वर्षों से सन्तों द्वारा <strong>श्री रामचरितमानस का अखंड पाठ</strong> निरंतर चल रहा है। धर्म, अर्थ, काम और मोक्ष — चारों पुरुषार्थों की प्राप्ति एवं कष्टों के निवारण हेतु भक्त यहाँ श्रद्धापूर्वक आते हैं।',
      'home.intro.btn1': 'पूरा इतिहास पढ़ें',
      'home.intro.btn2': 'सेवाएं एवं समय देखें',
      'home.hl1.kicker': '300+ वर्ष पुरानी विरासत',
      'home.hl1.title': 'शालिग्राम शिला विग्रह',
      'home.hl1.desc': 'नारनौल से कालाडेरा व त्रिपोलिया बाजार (जयपुर) होते हुए अनवरत पूजित प्राचीन दिव्य विग्रह।',
      'home.hl2.kicker': 'गया से पावन शिला',
      'home.hl2.title': 'पवित्र कसौटी पत्थर',
      'home.hl2.desc': 'मंगलवार व शनिवार को सीताराम संकीर्तन एवं हनुमान चालीसा पाठ के मध्य शिल्पित भव्य बड़ा विग्रह।',
      'home.hl3.kicker': 'त्रिवेणी धाम कृपा',
      'home.hl3.title': 'पूज्य खोजी जी महाराज',
      'home.hl3.desc': 'आचार्य ब्रह्मपीठाधीश्वर सद्गुरुदेव श्री खोजी जी महाराज द्वारा विधिवत प्राण-प्रतिष्ठा संपन्न।',
      'home.hl4.kicker': 'निरंतर साधना',
      'home.hl4.title': 'अखंड रामचरितमानस',
      'home.hl4.desc': 'सन्तों द्वारा कई वर्षों से निरंतर अखंड पाठ और धर्म, अर्थ, काम व मोक्ष का आशीर्वाद।',

      // Maharaj Preview / Section
      'maharaj.eyebrow': 'पूज्य गुरुदेव एवं सेवा',
      'maharaj.title': 'श्री श्री 1008 महामंडलेश्वर मनोहर दास जी महाराज',
      'maharaj.role': 'श्री चिंताहरण काले हनुमान जी मंदिर, मानसरोवर, जयपुर',
      'maharaj.imgAlt': 'श्री श्री 1008 महामंडलेश्वर मनोहर दास जी महाराज — मानसरोवर, जयपुर',
      'maharaj.p1': 'महामंडलेश्वर मनोहर दास जी अपने पूर्वजों की तीन सौ वर्षों की भक्ति-परंपरा को आगे बढ़ाते हुए मानसरोवर स्थित श्री चिंताहरण काले हनुमान जी मंदिर में निरंतर सेवारत हैं। उनकी तपस्या, साधना और मार्गदर्शन से हजारों भक्तों के जीवन में सुख, शांति एवं समृद्धि का संचार हुआ है।',
      'maharaj.p2': 'प्रत्येक मंगलवार, गुरुवार एवं शनिवार को महाराज जी स्वयं भक्तों की समस्याएं सुनकर हनुमान जी की कृपा से उचित समाधान प्रदान करते हैं। दूरस्थ भक्तों के लिए रविवार एवं बुधवार को ऑनलाइन वीडियो कॉल के माध्यम से भी मार्गदर्शन उपलब्ध है।',
      'maharaj.quote': '“सात मंगलवार अथवा सात शनिवार को मंदिर आकर तेल के ग्यारह दीपक जलाने, माला-प्रसाद अर्पित करने और सात बार हनुमान चालीसा का पाठ सुनाने से हनुमान जी महाराज की विशेष कृपा प्राप्त होती है। यह आस्था और विश्वास का पावन सैलाब है।” — महामंडलेश्वर मनोहर दास, जयपुर, राजस्थान',
      'maharaj.moreBtn': 'मंदिर एवं गुरुदेव के बारे में विस्तार से पढ़ें',
      'guruji.eyebrow': 'परम पूज्य सद्गुरुदेव • त्रिवेणी धाम',
      'guruji.title': 'श्रीमज्जगद्गुरु श्री खोजीद्वाराचार्य ब्रह्मपीठाधीश्वर काठियापरिवाराचार्य पद्मश्री विभूषित गौ-ब्राह्मण संतसेवी अनन्त श्री विभूषित स्वामी श्री नारायणदेवाचार्य (नारायणदास) जी महाराज',
      'guruji.desc': 'त्रिवेणी धाम के पूज्य आचार्य सद्गुरुदेव जी महाराज के पावन कर-कमलों द्वारा ही श्री चिंताहरण काले हनुमान जी के भव्य कसौटी-शिला विग्रह की विधिवत प्राण-प्रतिष्ठा एवं स्थापना संपन्न हुई।',
      'guruji.imgAlt': 'श्रीमज्जगद्गुरु श्री खोजीद्वाराचार्य स्वामी श्री नारायणदेवाचार्य (नारायणदास) जी महाराज',

      // 7-Tuesday/Saturday Tradition Highlight
      'tradition.eyebrow': 'पावन मान्यता एवं उपासना विधि',
      'tradition.title': 'सात मंगल या शनि का पावन संकल्प',
      'tradition.desc': 'छोटे एवं बड़े दोनों विग्रहों की यह अटूट मान्यता है कि जो भक्त पूर्ण श्रद्धा से सात मंगलवार या सात शनिवार मंदिर आकर विधि-विधान से आराधना करते हैं, हनुमान जी महाराज उनके सभी संकट हर लेते हैं और आर्थिक व पारिवारिक बाधाएं दूर होती हैं।',
      'tradition.s1.num': '7 दिवस',
      'tradition.s1.lbl': 'लगातार मंगलवार या शनिवार दर्शन',
      'tradition.s2.num': '11 दीपक',
      'tradition.s2.lbl': 'प्रभु के समक्ष तेल के दीपक प्रज्वलित करें',
      'tradition.s3.num': 'माला व प्रसाद',
      'tradition.s3.lbl': 'श्रद्धापूर्वक माला एवं प्रसाद अर्पित करें',
      'tradition.s4.num': '7 पाठ',
      'tradition.s4.lbl': 'मंदिर में बैठकर हनुमान चालीसा सुनाएं',

      // Services & Timings
      'services.eyebrow': 'दर्शन एवं समाधान',
      'services.title': 'विशेष झाड़े एवं समाधान',
      'services.subtitle': 'प्रत्येक सप्ताह इन तीन दिवसों पर महाराज जी द्वारा भक्तों की समस्याओं का समाधान किया जाता है',
      'services.tue.title': 'मंगलवार',
      'services.tue.desc': 'हनुमान जी का विशेष दिवस',
      'services.thu.title': 'गुरुवार',
      'services.thu.desc': 'विशेष झाड़े एवं समाधान',
      'services.sat.title': 'शनिवार',
      'services.sat.desc': 'शनि एवं हनुमान कृपा दिवस',
      'services.morning.lbl': 'प्रातःकालीन समय',
      'services.morning.val': 'सुबह 7:00 बजे से 10:00 बजे तक',
      'services.evening.lbl': 'सांयकालीन समय',
      'services.evening.val': 'शाम 6:00 बजे से 10:00 बजे तक',
      'services.token': 'भक्त मंदिर में <strong>नारियल</strong> लाकर <strong class="text-accent">निःशुल्क टोकन</strong> प्राप्त करें तथा महाराज जी से समाधान प्राप्त करें।',

      // Online Video Call
      'vc.eyebrow': 'ऑनलाइन वीडियो कॉल दर्शन',
      'vc.title': 'यदि भक्त मंदिर नहीं आ सकते हैं तो...',
      'vc.desc': 'जो भक्त किसी कारणवश मंदिर आने में असमर्थ हैं, उनके लिए रविवार एवं बुधवार को वीडियो कॉल के माध्यम से महाराज जी से समाधान उपलब्ध है। इसके लिए एडवांस बुकिंग अनिवार्य है।',
      'vc.days': 'रविवार एवं बुधवार',
      'vc.time': 'सुबह 9:00 बजे से 11:00 बजे तक',
      'vc.feeLabel': 'बुकिंग शुल्क',
      'vc.feeSub': 'एडवांस बुकिंग अनिवार्य',
      'vc.cta': 'अभी बुक करें',

      // Gallery & Video
      'gallery.eyebrow': 'गैलरी',
      'gallery.title': 'मंदिर की झलकियाँ',
      'gallery.subtitle': 'तस्वीर पर क्लिक कर बड़ा आकार देखें',
      'gallery.note': 'सभी तस्वीरें क्लिक कर बड़े आकार में देखें',
      'gallery.lightboxNote': 'वास्तविक फोटो जल्द जोड़ी जाएगी',
      'video.eyebrow': 'वीडियो',
      'video.title': 'मंदिर के वीडियो देखें',
      'video.subtitle': 'आरती, उत्सव एवं भक्तों के अनुभव — हमारे यूट्यूब चैनल पर देखें',
      'video.placeholder': 'वीडियो शीघ्र जोड़ा जाएगा — तब तक हमारे यूट्यूब चैनल पर जाएँ',
      'video.cta': 'यूट्यूब चैनल देखें',

      // Home CTA Strip
      'homeCta.eyebrow': 'भक्त सहायता एवं बुकिंग',
      'homeCta.title': 'दर्शन, समाधान या जानकारी के लिए संपर्क करें',
      'homeCta.desc': 'मंदिर का पूरा पता, Google Maps लोकेशन, ऑनलाइन बुकिंग फॉर्म अथवा सीधे व्हाट्सएप पर संपर्क करने के लिए नीचे दिए गए विकल्प चुनें।',
      'homeCta.btnContact': 'संपर्क व बुकिंग पेज पर जाएँ',
      'homeCta.btnWa': 'व्हाट्सएप पर संदेश भेजें',

      // Poster Extracted: Sansthan, Janampatrika, Special Sevas & 80G
      'sevaExt.eyebrow': 'संस्थान एवं विशेष सेवाएं',
      'sevaExt.title': 'श्री अखिल भारतीय वेद वेदांग ज्योतिष स्वाध्याय शोध संस्थान',
      'sevaExt.ashramNote': 'आश्रम में कार्यक्रम, अभिषेक, सन्त प्रसादी, पूजन आदि के लिए महाराज जी से सम्पर्क करें।',
      'sevaExt.janam.title': 'जन्मपत्रिका एवं परामर्श',
      'sevaExt.janam.price': 'जन्मपत्रिका बनवायें: ₹251/-',
      'sevaExt.janam.consult': '<strong>परामर्श शुल्क:</strong> ₹1100/- मात्र — अपनी समस्या का समाधान पायें',
      'sevaExt.janam.time': '<strong>समय:</strong> प्रातः 8 से 12 बजे तक, सायं 4 से 6 बजे तक',
      'sevaExt.janam.place': '<strong>स्थान:</strong> मन्दिर श्री चिन्ताहरण काले हनुमान जी परिसर',
      'sevaExt.janam.jhada': '<strong>झाड़े का समय (मंगल, गुरु व शनि):</strong> प्रातः 8 से 10, सायं 7 से 10 बजे',
      'sevaExt.special.title': 'विशेष सेवा (दक्षिणा विवरण)',
      'sevaExt.s1.name': 'हनुमान जी का चौला',
      'sevaExt.s1.fee': 'दक्षिणा: ₹1100 मात्र',
      'sevaExt.s2.name': '108 हनुमान चालीसा पाठ',
      'sevaExt.s2.fee': 'दक्षिणा: ₹501 मात्र',
      'sevaExt.s3.name': '24 घण्टे की रामायण पाठ',
      'sevaExt.s3.fee': 'दक्षिणा: ₹2100 मात्र',
      'sevaExt.s4.name': 'हनुमान जी की पौशाक',
      'sevaExt.s4.fee': 'दक्षिणा: ₹3100 मात्र',
      'sevaExt.s5.name': 'तुलसीदास सुन्दरकाण्ड',
      'sevaExt.s5.fee': 'दक्षिणा: ₹1100 मात्र',
      'sevaExt.s6.name': 'गौधन चारा सेवा',
      'sevaExt.s6.fee': 'दक्षिणा: ₹1500 मात्र (प्रतिमाह प्रति गाय)',
      'sevaExt.don.title': 'सन्तसेवा, गौसेवा, अन्न सेवा, मन्दिर सेवा',
      'sevaExt.don.body': '<strong>श्री अखिल भारतीय वेद वेदांग ज्योतिष स्वाध्याय शोध संस्थान</strong> के अन्तर्गत प्राप्त दान की राशि <strong>आयकर धारा 80जी (80G)</strong> के अन्तर्गत छूट प्राप्त होती है।',
      'sevaExt.don.receipt': '<strong>अतः दान की रसीद अवश्य प्राप्त करें।</strong>',
      'sevaExt.don.banner': 'आश्रम में कार्यक्रम, अभिषेक, सन्त प्रसादी, पूजन आदि के लिए महाराज जी से सम्पर्क करें • 80जी (80G) आयकर छूट हेतु दान की रसीद अवश्य प्राप्त करें।',
      'sevaExt.janam.waBtn': 'व्हाट्सएप पर बुक करें',
      'sevaExt.itemWa': 'व्हाट्सएप करें',
      'sevaExt.special.waBtn': 'विशेष सेवा हेतु व्हाट्सएप करें',
      'sevaExt.don.waBtn': 'दान / सेवा हेतु संपर्क करें',

      // Four Sacred Trees
      'trees.eyebrow': 'पावन वृक्ष महिमा एवं संस्थान परिचय',
      'trees.title': 'पावन वृक्षों का आध्यात्मिक महत्व',
      'trees.subtitle': 'श्री अखिल भारतीय वेद वेदांग ज्योतिष स्वाध्याय शोध संस्थान — श्री चिन्ताहरण काले हनुमान जी महाराज',
      'trees.t1.title': 'वट (बरगद)',
      'trees.t1.desc': 'वट वृक्ष या बरगद के पेड़ के तने में भगवान विष्णु, जड़ में ब्रह्मा तथा शाखाओं में शिव का वास होता है। वट वृक्ष को त्रिमूर्ति का प्रतीक माना गया है। विशाल एवं दीर्घजीवी होने के कारण सुहागिन महिलाएँ अपने पति की लंबी उम्र के लिए वट सावित्री के दिन बरगद के पेड़ की परिक्रमा कर पूजा करती हैं। इसके पूजन और इसकी जड़ में जल देने से पुण्य प्राप्ति होती है। संतान के इच्छित लोग इसकी विशेष पूजा करते हैं। यह बहुत लंबे समय तक जीवित रहता है, अतः इसे अक्षयवट भी कहा जाता है।',
      'trees.t2.title': 'कल्पवृक्ष',
      'trees.t2.desc': 'वेद और पुराणों में कल्पवृक्ष का उल्लेख मिलता है। कल्पवृक्ष स्वर्ग का एक विशेष वृक्ष है। पौराणिक धर्मग्रंथों और हिन्दू मान्यताओं के अनुसार यह माना जाता है कि इस वृक्ष की परिक्रमा करने अथवा इसके नीचे बैठकर पूजा करने से जो भी इच्छा की जाती है, वह पूर्ण हो जाती है। कल्पवृक्ष कई आध्यात्मिक, धार्मिक और पर्यावरणीय मूल्यों में शामिल है। यह पृथ्वी पर एक दिव्य पेड़ के रूप में जाना जाता है।',
      'trees.t3.title': 'कदम्ब',
      'trees.t3.desc': 'कदम्ब का वृक्ष श्रीकृष्ण की लीलाओं से जुड़ा होने के कारण विशेष महत्व रखता है। अमावस्या, पूर्णिमा, एकादशी और चौथ समेत कई तिथियों पर महिलाएँ इस वृक्ष का पूजन करके वस्त्र आदि चढ़ाती हैं। एक पौराणिक कथा के मुताबिक स्वर्ग से अमृत पीकर लौट रहे भगवान विष्णु के वाहन गरुड़ की चोंच से कुछ बूंदें कदम्ब के वृक्ष पर गिर गई थीं, इस कारण यह अमृत तुल्य माना जाता है। 29 नक्षत्रों में से शतभिषा नक्षत्र का वृक्ष कदम्ब कामदेव का प्रिय माना जाता है, तथा यह भगवान विष्णु, देवी पार्वती और काली का भी प्रिय वृक्ष है।',
      'trees.t4.title': 'पीपल',
      'trees.t4.desc': 'पीपल का वृक्ष भगवान विष्णु का रूप है। सोमवती अमावस्या के दिन पीपल के वृक्ष में साक्षात भगवान विष्णु और लक्ष्मी जी का वास होता है। पीपल की जड़ में विष्णु, तने में केशव, शाखाओं में नारायण, पत्तों में भगवान हरि और फलों में सब देवताओं से युक्त अच्युत सदा निवास करते हैं। इस वृक्ष की सेवा करने से मनुष्यों के हजारों पापों का नाश होता है। इसकी परिक्रमा करने से आयु लंबी होती है; जो व्यक्ति इस वृक्ष को पानी देता है, वह सभी पापों से छुटकारा पाकर स्वर्ग को जाता है। पीपल में पितरों का वास माना गया है। शनि की साढ़ेसाती या ढैय्या के कुप्रभाव से बचने के लिए हर शनिवार पीपल के वृक्ष पर जल चढ़ाकर सात बार परिक्रमा करनी चाहिए।',

      // About Page Specific
      'about.hero.kicker': 'पावन गाथा एवं परंपरा',
      'about.hero.title': 'श्री चिंताहरण काले हनुमान जी मंदिर का इतिहास',
      'about.hero.desc': 'नारनौल से कालाडेरा, त्रिपोलिया बाजार और फिर मानसरोवर (जयपुर) तक तीन सौ वर्षों की अटूट भक्ति, शालिग्राम शिला और गया के कसौटी पत्थर से बने दिव्य विग्रह की पावन कथा।',
      'about.timeline.eyebrow': 'मंदिर की ऐतिहासिक यात्रा',
      'about.timeline.title': 'नारनौल से मानसरोवर तक दिव्य विरासत',
      'about.timeline.subtitle': 'महामंडलेश्वर मनोहर दास जी के श्रीमुख से वर्णित मंदिर एवं विग्रह स्थापना की प्रमाणिक परंपरा',

      'about.s1.step': 'चरण 01 • लगभग 300 वर्ष पूर्व',
      'about.s1.title': 'नारनौल (हरियाणा) एवं प्राचीन शालिग्राम शिला विग्रह',
      'about.s1.p': 'हमारा परिवार परंपरागत रूप से वर्तमान हरियाणा राज्य के नारनौल क्षेत्र (राजस्थान सीमा के अत्यंत निकट) में निवास करता था। लगभग 300 वर्ष पूर्व राजा-महाराजाओं के समय में हमारे पूर्वज वहाँ से राजस्थान आए। उनके साथ भगवान हनुमान जी का एक अत्यंत प्राचीन एवं दिव्य छोटा विग्रह था, जो पवित्र शालिग्राम शिला पर अंकित है।',

      'about.s2.step': 'चरण 02 • कालाडेरा एवं जयपुर स्थापना',
      'about.s2.title': 'कालाडेरा से त्रिपोलिया बाजार, जयपुर में स्थापना',
      'about.s2.p': 'राजस्थान आने के बाद हमारा परिवार वर्तमान जयपुर जिले के पास कालाडेरा क्षेत्र में निवास करने लगा और वहाँ इस पावन विग्रह की नियमित पूजा-अर्चना होती रही। जब जयपुर नगर की स्थापना हुई, तब राजपरिवार के आमंत्रण पर हमारा परिवार जयपुर शहर के त्रिपोलिया बाजार स्थित "हनुमान जी का रास्ता" में आकर बसा और यह विग्रह वहीं स्थापित हुआ। तब से निरंतर पूजा, ध्यान और साधना अनवरत चल रही है।',

      'about.s3.step': 'चरण 03 • लगभग सन् 2005',
      'about.s3.title': 'मानसरोवर क्षेत्र में पावन धाम की स्थापना',
      'about.s3.p': 'हनुमान जी की कृपा और दिव्य प्रेरणा से लगभग सन् 2005 में यह स्थान मानसरोवर, जयपुर में प्राप्त हुआ — इस पावन भाव के साथ कि यहाँ से भगवान की पूजा आम जनमानस के लिए कल्याणकारी एवं लाभकारी बनी रहे। यहाँ विराजमान होने के बाद से ही भक्तजन नियमित रूप से दर्शन-पूजन करने लगे और प्रभु की कृपा से उनके कार्य सिद्ध होने लगे।',

      'about.s4.step': 'चरण 04 • कसौटी पत्थर एवं वैदिक निर्माण',
      'about.s4.title': 'गया की कसौटी शिला से भव्य बड़े विग्रह का निर्माण',
      'about.s4.p': 'समय के साथ दिव्य भाव प्रकट हुआ कि सूक्ष्म स्वरूप के साथ एक विशाल विग्रह भी स्थापित किया जाए। यह बड़ा विग्रह कोई साधारण शिला नहीं, बल्कि पवित्र कसौटी पत्थर से बना है — वही कसौटी पत्थर जिस पर स्वर्णकार सोने की शुद्धता परखते हैं। गया क्षेत्र से महात्माओं के सहयोग व विधि-विधान से यह शिला लाई गई और मंदिर स्थान पर ही सन्तों व आचार्यों द्वारा वैदिक पूजन कराया गया।',

      'about.s5.step': 'चरण 05 • मंगल-शनि साधना व प्राण-प्रतिष्ठा',
      'about.s5.title': 'हनुमान चालीसा की धुन व त्रिवेणी धाम द्वारा प्राण-प्रतिष्ठा',
      'about.s5.p': 'शिल्पकार इस विग्रह का निर्माण केवल मंगलवार और शनिवार को ही करते थे; अन्य दिनों में शिला को श्रद्धापूर्वक वस्त्र से ढक दिया जाता था। निर्माण के समय निरंतर हनुमान चालीसा पाठ और "सीताराम-सीताराम" नाम की मधुर धुन चलती थी। पूर्ण होने पर त्रिवेणी धाम के पूज्य आचार्य ब्रह्मपीठाधीश्वर श्री खोजी जी महाराज (सद्गुरुदेव) द्वारा विधिवत प्राण-प्रतिष्ठा संपन्न हुई।',

      'about.s6.step': 'चरण 06 • अखंड पाठ एवं आस्था का संगम',
      'about.s6.title': 'चारों पुरुषार्थों की प्राप्ति व अखंड रामचरितमानस पाठ',
      'about.s6.p': 'बड़े स्वरूप की स्थापना के बाद से यहाँ भक्तों का जनसैलाब उमड़ता रहा है, और विशेषकर पिछले आठ वर्षों में मंदिर की महिमा दूर-दूर तक फैली है। सभी प्रकार के कष्टों और आर्थिक परेशानियों का यहाँ निवारण होता है। धर्म, अर्थ, काम और मोक्ष चारों के लिए प्रभु को पूजा जाता है, तथा कई वर्षों से सन्तों द्वारा श्री रामचरितमानस का अखंड पाठ भी निरंतर चल रहा है।',

      // Contact Page Specific
      'contact.hero.kicker': 'मंदिर संपर्क एवं बुकिंग',
      'contact.hero.title': 'संपर्क करें एवं दर्शन बुक करें',
      'contact.hero.desc': 'मंदिर का पता, मानचित्र, दर्शन समय, निःशुल्क टोकन एवं ऑनलाइन वीडियो कॉल बुकिंग की संपूर्ण जानकारी — सीधे व्हाट्सएप पर संदेश भेजें।',

      'booking.eyebrow': 'ऑनलाइन बुकिंग एवं संदेश',
      'booking.title': 'अपना दर्शन एवं समाधान बुक करें',
      'booking.subtitle': 'फॉर्म भरें — आपकी जानकारी सीधे मंदिर के व्हाट्सएप नंबर (+91 9610666669) पर आपकी चुनी हुई भाषा में खुल जाएगी',
      'booking.type.lbl': 'सेवा का प्रकार',
      'booking.type.opt1': 'मंदिर में दर्शन व निःशुल्क टोकन (मंगल / गुरु / शनि)',
      'booking.type.opt2': 'ऑनलाइन वीडियो कॉल समाधान (रवि / बुध — ₹1100)',
      'booking.type.opt3': 'अन्य जानकारी / पूजा पूछताछ',
      'booking.name.lbl': 'नाम',
      'booking.name.ph': 'अपना पूरा नाम लिखें',
      'booking.mobile.lbl': 'मोबाइल नंबर',
      'booking.mobile.ph': '10 अंकों का मोबाइल नंबर',
      'booking.city.lbl': 'शहर',
      'booking.city.ph': 'अपने शहर का नाम लिखें',
      'booking.problem.lbl': 'समस्या / संदेश',
      'booking.problem.ph': 'अपनी समस्या या प्रश्न संक्षेप में लिखें',
      'booking.date.lbl': 'पसंदीदा तारीख',
      'booking.submit': 'व्हाट्सएप पर बुकिंग जानकारी भेजें',
      'booking.hint': 'सबमिट करने पर आपकी जानकारी के साथ व्हाट्सएप खुलेगा, जहाँ से आप सीधे मंदिर को संदेश भेज सकते हैं।',
      'booking.sent': 'आपकी बुकिंग जानकारी व्हाट्सएप पर भेजने हेतु तैयार है — कृपया व्हाट्सएप में संदेश भेजें।',

      'contact.eyebrow': 'संपर्क सूत्र',
      'contact.title': 'मंदिर तक कैसे पहुँचें',
      'contact.addr.title': 'मंदिर का पता',
      'contact.addr.body': 'प्रजापति विहार कॉलोनी,<br>पटेल मार्ग के सामने,<br>न्यू सांगानेर रोड,<br>मानसरोवर, जयपुर,<br>राजस्थान, भारत',
      'contact.call.text': '+91 9610666669 (कॉल करें)',
      'contact.wa.text': 'व्हाट्सएप पर संदेश भेजें (+91 9610666669)',
      'contact.map.btn': 'Google Maps पर देखें',

      'social.eyebrow': 'सोशल मीडिया से जुड़ें',
      'social.title': 'हमें फॉलो करें',
      'social.fb': 'मंदिर का आधिकारिक पेज',

      // FAQ
      'faq.eyebrow': 'अक्सर पूछे जाने वाले प्रश्न',
      'faq.title': 'आपके प्रश्नों के उत्तर',
      'faq.q1': 'क्या मंदिर में झाड़े एवं समाधान हेतु टोकन शुल्क लगता है?',
      'faq.a1': 'नहीं, मंदिर में प्रत्यक्ष दर्शन, झाड़े एवं समाधान हेतु टोकन पूर्णतः निःशुल्क है। भक्त नारियल लाकर आसानी से टोकन प्राप्त कर सकते हैं।',
      'faq.q2': 'क्या ऑनलाइन वीडियो कॉल समाधान उपलब्ध है?',
      'faq.a2': 'हाँ, जो भक्त मंदिर आने में असमर्थ हैं उनके लिए रविवार एवं बुधवार सुबह 9:00 से 11:00 बजे तक वीडियो कॉल द्वारा समाधान उपलब्ध है। इसके लिए एडवांस बुकिंग अनिवार्य है।',
      'faq.q3': 'ऑनलाइन वीडियो कॉल बुकिंग शुल्क कितना है?',
      'faq.a3': 'ऑनलाइन वीडियो कॉल बुकिंग हेतु शुल्क <strong>₹1100</strong> निर्धारित है, जो एडवांस में जमा करना अनिवार्य है।',
      'faq.q4': 'सात मंगलवार या सात शनिवार के संकल्प की क्या विधि है?',
      'faq.a4': 'भक्त लगातार सात मंगलवार या सात शनिवार मंदिर आकर तेल के 11 दीपक जलाते हैं, माला व प्रसाद अर्पित करते हैं और मंदिर में बैठकर 7 बार हनुमान चालीसा का पाठ हनुमान जी को सुनाते हैं।',

      // Footer
      'footer.kicker': 'जय श्री राम',
      'footer.title': 'श्री चिंताहरण काले हनुमान जी मंदिर',
      'footer.place': 'प्रजापति विहार कॉलोनी, न्यू सांगानेर रोड, मानसरोवर, जयपुर, राजस्थान, भारत',
      'footer.copy': 'श्री चिंताहरण काले हनुमान जी मंदिर — सभी अधिकार सुरक्षित।'
    },

    en: {
      // Meta & Chrome
      'skip.link': 'Skip to main content',
      'brand.kicker': 'Jai Shri Ram',
      'brand.title': 'Chintaharan Kale Hanuman Mandir',
      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.services': 'Services',
      'nav.contact': 'Contact Us',
      'nav.book': 'Book Darshan',
      'aria.theme': 'Toggle dark or light mode',
      'aria.menu': 'Open navigation menu',
      'aria.top': 'Back to top',
      'aria.map': 'View temple on Google Maps',
      'aria.call': 'Call the temple',
      'aria.wa': 'Send a WhatsApp message',
      'aria.close': 'Close',

      // Page Titles
      'title.home': 'Shri Chintaharan Kale Hanuman Ji Mandir | Mansarovar, Jaipur — Official Website',
      'title.about': 'About Us & Sacred History | Shri Chintaharan Kale Hanuman Ji Mandir, Jaipur',
      'title.contact': 'Contact Us & Online Booking | Shri Chintaharan Kale Hanuman Ji Mandir, Jaipur',

      // Home Hero
      'hero.kicker': 'Jai Shri Ram',
      'hero.title': 'Shri Chintaharan Kale<br class="sm-br"> Hanuman Ji Mandir',
      'hero.desc': 'Welcome to the miraculous Shri Chintaharan Kale Hanuman Ji Mandir in Mansarovar, Jaipur. Here, through sincere faith, devotion, and service, every devotee’s worries are gently relieved.',
      'hero.cta.address': 'Temple Address',
      'hero.cta.booking': 'Online Booking',
      'hero.cta.about': 'Explore Sacred History',
      'hero.badge.token': 'Free Darshan Token',
      'hero.badge.video': 'Online Video Call Darshan',
      'hero.badge.days': 'Tue • Thu • Sat Special Samadhan',
      'hero.imgAlt': 'Shri Chintaharan Kale Hanuman Ji — Mansarovar, Jaipur',
      'hero.darshanCaption': 'Shri Chintaharan Kale Hanuman Ji — Sacred Darshan',

      // Home Overview
      'home.intro.eyebrow': 'Sacred Introduction',
      'home.intro.title': 'Over 300 Years of Devotion, Faith & Divine Grace',
      'home.intro.p1': 'The miraculous <strong>Shri Chintaharan Kale Hanuman Ji Mandir</strong> enshrines an ancient, deeply revered idol (Vigraha) of Lord Hanuman inscribed upon a sacred <strong>Shaligram Shila</strong>. Nearly 300 years ago, our ancestors migrated from Narnaul (Haryana) to Kaladera in Rajasthan, and upon the founding of Jaipur city, the sacred idol was established at Hanuman Ji Ka Rasta, Tripolia Bazar.',
      'home.intro.p2': 'Around the year 2005, by Lord Hanuman’s divine grace, this sacred seat was established in Mansarovar, Jaipur for the welfare of all devotees. Later, a grand larger Vigraha was sculpted from rare black <strong>Kasauti stone</strong> sourced from Gaya, and its Pran Pratishtha was performed by <strong>Acharya Brahmpithadhishwar Pujya Khoji Ji Maharaj</strong> of Triveni Dham.',
      'home.intro.p3': 'For many years, saints (Sants) have continuously maintained an uninterrupted <strong>Akhand Shri Ramcharitmanas Paath</strong> here. Devotees visit with deep reverence for relief from hardships and for blessings across all four aims of life — Dharma, Artha, Kama, and Moksha.',
      'home.intro.btn1': 'Read Full Sacred History',
      'home.intro.btn2': 'View Services & Timings',
      'home.hl1.kicker': '300+ Year Lineage',
      'home.hl1.title': 'Shaligram Shila Vigraha',
      'home.hl1.desc': 'Ancient revered idol worshipped continuously from Narnaul through Kaladera and Tripolia Bazar, Jaipur.',
      'home.hl2.kicker': 'Sacred Stone from Gaya',
      'home.hl2.title': 'Holy Kasauti Touchstone',
      'home.hl2.desc': 'Grand Vigraha sculpted exclusively on Tuesdays and Saturdays amid Hanuman Chalisa and Sitaram chanting.',
      'home.hl3.kicker': 'Triveni Dham Blessings',
      'home.hl3.title': 'Pujya Khoji Ji Maharaj',
      'home.hl3.desc': 'Pran Pratishtha performed by Satgurudev Acharya Brahmpithadhishwar Shri Khoji Ji Maharaj.',
      'home.hl4.kicker': 'Continuous Sadhana',
      'home.hl4.title': 'Akhand Ramcharitmanas',
      'home.hl4.desc': 'Uninterrupted recitation by saints for years, blessing devotees across Dharma, Artha, Kama, and Moksha.',

      // Maharaj Preview / Section
      'maharaj.eyebrow': 'Revered Spiritual Guide',
      'maharaj.title': 'Shri Shri 1008 Mahamandaleshwar Manohar Das Ji Maharaj',
      'maharaj.role': 'Shri Chintaharan Kale Hanuman Ji Mandir, Mansarovar, Jaipur',
      'maharaj.imgAlt': 'Shri Shri 1008 Mahamandaleshwar Manohar Das Ji Maharaj — Mansarovar, Jaipur',
      'maharaj.p1': 'Carrying forward a family spiritual lineage spanning more than three centuries, Mahamandaleshwar Manohar Das Ji has dedicated his life to serving Shri Chintaharan Kale Hanuman Ji Mandir. Through his sadhana, wisdom, and blessings, countless devotees have found peace, clarity, and relief from life’s struggles.',
      'maharaj.p2': 'Every Tuesday, Thursday, and Saturday, Maharaj Ji personally listens to devotees and offers spiritual guidance and samadhan by Lord Hanuman’s grace. For devotees unable to travel to Jaipur, online video call consultations are also available on Sundays and Wednesdays.',
      'maharaj.quote': '“Devotees who visit for seven Tuesdays or Saturdays, light eleven oil lamps (diyas), offer garlands and prasad, and sit here to recite the Hanuman Chalisa seven times receive the special grace of Hanuman Ji Maharaj. This is a living tide of faith and devotion.” — Mahamandaleshwar Manohar Das, Jaipur, Rajasthan',
      'maharaj.moreBtn': 'Read More About the Temple & Maharaj Ji',
      'guruji.eyebrow': 'Revered Satgurudev • Triveni Dham',
      'guruji.title': 'Shrimadjagadguru Shri Khojidwaracharya Brahmpithadhishwar Kathiyaparivaracharya Padma Shri Awardee Gau-Brahman Santsevi Ananta Shri Vibhushit Swami Shri Narayandevacharya (Narayandas) Ji Maharaj',
      'guruji.desc': 'Our revered Satgurudev of Triveni Dham graciously performed the sacred Pran Pratishtha and installation of the grand Kasauti-stone Vigraha of Shri Chintaharan Kale Hanuman Ji.',
      'guruji.imgAlt': 'Shrimadjagadguru Shri Khojidwaracharya Swami Shri Narayandevacharya (Narayandas) Ji Maharaj',

      // 7-Tuesday/Saturday Tradition Highlight
      'tradition.eyebrow': 'Sacred Devotional Observance',
      'tradition.title': 'The Seven Tuesdays or Saturdays Sankalp',
      'tradition.desc': 'Both the ancient Shaligram Vigraha and the grand Kasauti Vigraha carry a cherished spiritual tradition: devotees who observe seven consecutive Tuesdays or Saturdays with pure faith experience divine grace and resolution of financial, personal, and spiritual difficulties.',
      'tradition.s1.num': '7 Weeks',
      'tradition.s1.lbl': 'Consecutive Tuesdays or Saturdays',
      'tradition.s2.num': '11 Diyas',
      'tradition.s2.lbl': 'Light eleven oil lamps before the Lord',
      'tradition.s3.num': 'Garland & Prasad',
      'tradition.s3.lbl': 'Offer fresh garland and sacred prasad',
      'tradition.s4.num': '7 Recitations',
      'tradition.s4.lbl': 'Recite Hanuman Chalisa 7 times in temple',

      // Services & Timings
      'services.eyebrow': 'Darshan & Samadhan',
      'services.title': 'Special Jhada & Spiritual Samadhan',
      'services.subtitle': 'Every week on these three sacred days, Maharaj Ji guides devotees and resolves their difficulties',
      'services.tue.title': 'Tuesday',
      'services.tue.desc': 'Special Day of Lord Hanuman',
      'services.thu.title': 'Thursday',
      'services.thu.desc': 'Special Jhada & Samadhan',
      'services.sat.title': 'Saturday',
      'services.sat.desc': 'Shani & Hanuman Grace Day',
      'services.morning.lbl': 'Morning Hours',
      'services.morning.val': '7:00 AM to 10:00 AM',
      'services.evening.lbl': 'Evening Hours',
      'services.evening.val': '6:00 PM to 10:00 PM',
      'services.token': 'Devotees may bring a <strong>coconut</strong> to the temple to receive a <strong class="text-accent">free token</strong> for personal guidance and samadhan from Maharaj Ji.',

      // Online Video Call
      'vc.eyebrow': 'Online Video Call Darshan',
      'vc.title': 'If you cannot visit the temple in person...',
      'vc.desc': 'For devotees living far away or unable to visit Jaipur in person, spiritual guidance and samadhan with Maharaj Ji are available via video call on Sundays and Wednesdays. Advance booking is mandatory.',
      'vc.days': 'Sunday & Wednesday',
      'vc.time': '9:00 AM to 11:00 AM',
      'vc.feeLabel': 'Booking Fee',
      'vc.feeSub': 'Advance booking mandatory',
      'vc.cta': 'Book Now',

      // Gallery & Video
      'gallery.eyebrow': 'Gallery',
      'gallery.title': 'Glimpses of the Temple',
      'gallery.subtitle': 'Click any card to view a larger preview',
      'gallery.note': 'Click any photograph above to view it in full size',
      'gallery.lightboxNote': 'Authentic photograph coming soon',
      'video.eyebrow': 'Videos',
      'video.title': 'Watch Temple Videos',
      'video.subtitle': 'Aarti, sacred celebrations, and devotee experiences — watch on our YouTube channel',
      'video.placeholder': 'Videos will be embedded soon — visit our YouTube channel in the meantime',
      'video.cta': 'Visit YouTube Channel',

      // Home CTA Strip
      'homeCta.eyebrow': 'Devotee Assistance & Booking',
      'homeCta.title': 'Reach Out for Darshan, Samadhan, or Guidance',
      'homeCta.desc': 'Find our Mansarovar address, Google Maps directions, online darshan booking form, or message us directly on WhatsApp.',
      'homeCta.btnContact': 'Go to Contact & Booking',
      'homeCta.btnWa': 'Message on WhatsApp',

      // Poster Extracted: Sansthan, Janampatrika, Special Sevas & 80G
      'sevaExt.eyebrow': 'Sansthan & Special Sevas',
      'sevaExt.title': 'Shri Akhil Bharatiya Ved Vedang Jyotish Swadhyay Shodh Sansthan',
      'sevaExt.ashramNote': 'Contact Maharaj Ji for ashram events, Abhishek, Sant Prasadi, Puja, and special rituals.',
      'sevaExt.janam.title': 'Janampatrika & Consultation',
      'sevaExt.janam.price': 'Janampatrika Preparation: ₹251/-',
      'sevaExt.janam.consult': '<strong>Consultation Fee:</strong> ₹1100/- only — Receive guidance and solutions for your concerns',
      'sevaExt.janam.time': '<strong>Timings:</strong> Morning 8:00 AM to 12:00 PM, Evening 4:00 PM to 6:00 PM',
      'sevaExt.janam.place': '<strong>Location:</strong> Shri Chintaharan Kale Hanuman Ji Mandir Premises',
      'sevaExt.janam.jhada': '<strong>Jhada Timings (Tue, Thu & Sat):</strong> Morning 8:00–10:00 AM, Evening 7:00–10:00 PM',
      'sevaExt.special.title': 'Special Sevas (Dakshina Details)',
      'sevaExt.s1.name': 'Hanuman Ji Chola',
      'sevaExt.s1.fee': 'Dakshina: ₹1100 only',
      'sevaExt.s2.name': '108 Hanuman Chalisa Paath',
      'sevaExt.s2.fee': 'Dakshina: ₹501 only',
      'sevaExt.s3.name': '24-Hour Ramayana Paath',
      'sevaExt.s3.fee': 'Dakshina: ₹2100 only',
      'sevaExt.s4.name': 'Hanuman Ji Poshak (Attire)',
      'sevaExt.s4.fee': 'Dakshina: ₹3100 only',
      'sevaExt.s5.name': 'Tulsidas Sundarkand Paath',
      'sevaExt.s5.fee': 'Dakshina: ₹1100 only',
      'sevaExt.s6.name': 'Gaudhan Fodder Seva',
      'sevaExt.s6.fee': 'Dakshina: ₹1500/month per cow',
      'sevaExt.don.title': 'Sant Seva, Gau Seva, Anna Seva & Mandir Seva',
      'sevaExt.don.body': 'Donations received under <strong>Shri Akhil Bharatiya Ved Vedang Jyotish Swadhyay Shodh Sansthan</strong> qualify for income tax exemption under <strong>Section 80G</strong>.',
      'sevaExt.don.receipt': '<strong>Please be sure to collect your official donation receipt.</strong>',
      'sevaExt.don.banner': 'Contact Maharaj Ji for ashram programs, Abhishek, Sant Prasadi, and Puja • Donations qualify for 80G tax exemption (please collect your receipt).',
      'sevaExt.janam.waBtn': 'Book via WhatsApp',
      'sevaExt.itemWa': 'WhatsApp',
      'sevaExt.special.waBtn': 'Inquire on WhatsApp',
      'sevaExt.don.waBtn': 'Donate / Contact on WhatsApp',

      // Four Sacred Trees
      'trees.eyebrow': 'Sacred Trees & Sansthan Heritage',
      'trees.title': 'Spiritual Significance of the Four Sacred Trees',
      'trees.subtitle': 'Shri Akhil Bharatiya Ved Vedang Jyotish Swadhyay Shodh Sansthan — Shri Chintaharan Kale Hanuman Ji Maharaj',
      'trees.t1.title': 'Vat (Banyan Tree)',
      'trees.t1.desc': 'In the Vat (Banyan) tree, Lord Vishnu resides in the trunk, Lord Brahma in the roots, and Lord Shiva in the branches — symbolizing the Trimurti. Revered for its grandeur and longevity, married women circumambulate and worship the Banyan tree on Vat Savitri for their husband’s long life. Offering worship and watering its roots brings spiritual merit, and those praying for children perform special puja here. Because of its extraordinary lifespan, it is also called Akshayavat.',
      'trees.t2.title': 'Kalpavriksha',
      'trees.t2.desc': 'Mentioned across the Vedas and Puranas, Kalpavriksha is a sacred celestial tree. According to Hindu scriptures and tradition, circumambulating this tree or sitting beneath it in prayer fulfills heartfelt wishes. Representing deep spiritual, religious, and environmental values, it is revered as a divine tree upon the earth.',
      'trees.t3.title': 'Kadamba Tree',
      'trees.t3.desc': 'Associated with Lord Krishna’s divine pastimes, the Kadamba tree holds special sanctity. On auspicious tithis such as Amavasya, Purnima, Ekadashi, and Chauth, devotees worship it and offer sacred cloth. According to Puranic lore, drops of celestial nectar fell onto the Kadamba tree from the beak of Garuda, Lord Vishnu’s mount, making it nectar-like. Among the 29 nakshatras, Shatabhisha’s sacred tree Kadamba is also dear to Lord Vishnu, Goddess Parvati, and Goddess Kali.',
      'trees.t4.title': 'Peepal Tree',
      'trees.t4.desc': 'The Peepal tree is a sacred embodiment of Lord Vishnu; on Somvati Amavasya, Lord Vishnu and Goddess Lakshmi dwell in it directly. Vishnu resides in its roots, Keshava in its trunk, Narayana in its branches, Hari in its leaves, and all deities in its fruits. Serving and watering the Peepal tree cleanses sins and grants longevity, and it is also the sacred abode of ancestors (Pitras). To mitigate the effects of Shani Sade Sati or Dhaiya, devotees offer water and perform seven circumambulations each Saturday.',

      // About Page Specific
      'about.hero.kicker': 'Sacred Lineage & Heritage',
      'about.hero.title': 'History of Shri Chintaharan Kale Hanuman Ji Mandir',
      'about.hero.desc': 'A three-century journey of unwavering devotion from Narnaul to Kaladera, Tripolia Bazar, and Mansarovar (Jaipur) — honoring the ancient Shaligram Shila and the grand Kasauti stone Vigraha.',
      'about.timeline.eyebrow': 'Historical Journey',
      'about.timeline.title': 'From Narnaul to Mansarovar: Our Sacred Heritage',
      'about.timeline.subtitle': 'The authentic temple chronicle narrated by Mahamandaleshwar Manohar Das Ji',

      'about.s1.step': 'Chapter 01 • ~300 Years Ago',
      'about.s1.title': 'Narnaul Origins & Ancient Shaligram Shila Vigraha',
      'about.s1.p': 'Traditionally, our forefathers resided in Narnaul (now in Haryana, near the Rajasthan border). Roughly 300 years ago, during the era of kings and royal kingdoms, our ancestors moved into Rajasthan carrying an ancient, deeply sacred small idol (Vigraha) of Lord Hanuman inscribed upon a holy Shaligram Shila.',

      'about.s2.step': 'Chapter 02 • Kaladera & Founding of Jaipur',
      'about.s2.title': 'Kaladera to Hanuman Ji Ka Rasta, Tripolia Bazar',
      'about.s2.p': 'Upon arriving in Rajasthan, our family settled in the Kaladera area near present-day Jaipur and continued regular worship of the small Vigraha. When Jaipur city was established, the royal rulers invited our family to reside at Hanuman Ji Ka Rasta in Tripolia Bazar, where the sacred idol was enshrined. Ever since, daily puja, meditation, and sadhana have continued uninterrupted.',

      'about.s3.step': 'Chapter 03 • Around 2005',
      'about.s3.title': 'Divine Arrival in Mansarovar, Jaipur',
      'about.s3.p': 'Around the year 2005, by Lord Hanuman’s divine will and grace—so that His worship would bring widespread welfare and relief to the general public—this sacred site in Mansarovar was blessed. Soon after establishment here, devotees began visiting regularly for worship, and by His grace their prayers and endeavors were fulfilled.',

      'about.s4.step': 'Chapter 04 • Sacred Kasauti Stone from Gaya',
      'about.s4.title': 'Crafting the Grand Vigraha from Touchstone',
      'about.s4.p': 'In time, divine inspiration arose to install a grand Vigraha alongside the smaller ancient idol. Rather than ordinary stone, it was sculpted from rare Kasauti stone (touchstone)—the sacred dense black stone goldsmiths use to test gold’s purity. Guided by saints in the Gaya region, the stone was ceremonially sourced, brought to Jaipur, and consecrated by saints and Vedic scholars at this very site before sculpting began.',

      'about.s5.step': 'Chapter 05 • Tue/Sat Sculpting & Consecration',
      'about.s5.title': 'Chanting Sitaram & Pran Pratishtha by Pujya Khoji Ji',
      'about.s5.p': 'Artisans sculpted the grand idol strictly on Tuesdays and Saturdays, reverently covering it with cloth on all other days. Throughout the long sculpting process, they continuously recited the Hanuman Chalisa and chanted “Sitaram, Sitaram.” Upon completion, our revered Satgurudev, Acharya Brahmpithadhishwar Pujya Khoji Ji Maharaj of Triveni Dham, performed the sacred Pran Pratishtha.',

      'about.s6.step': 'Chapter 06 • Akhand Paath & Living Faith',
      'about.s6.title': 'Four Purusharthas & Continuous Ramcharitmanas',
      'about.s6.p': 'Following the consecration of the grand Vigraha, waves of devotees began arriving, and over the past eight years the temple’s spiritual renown has flourished. People find relief from every hardship, including financial struggles, and worship Lord Hanuman for Dharma, Artha, Kama, and Moksha. Saints have also maintained an uninterrupted Akhand Shri Ramcharitmanas Paath here for years.',

      // Contact Page Specific
      'contact.hero.kicker': 'Connect & Reserve',
      'contact.hero.title': 'Contact Us & Book Online Darshan',
      'contact.hero.desc': 'Find our Mansarovar location, directions, darshan hours, free token details, and submit your inquiry directly to our official WhatsApp.',

      'booking.eyebrow': 'Online Booking & Inquiry',
      'booking.title': 'Book Your Darshan & Samadhan',
      'booking.subtitle': 'Fill out the form below — your details will open in WhatsApp (+91 9610666669) in your currently selected language',
      'booking.type.lbl': 'Service Type',
      'booking.type.opt1': 'In-Person Darshan & Free Token (Tue / Thu / Sat)',
      'booking.type.opt2': 'Online Video Call Samadhan (Sun / Wed — ₹1100)',
      'booking.type.opt3': 'General Temple / Puja Inquiry',
      'booking.name.lbl': 'Full Name',
      'booking.name.ph': 'Enter your full name',
      'booking.mobile.lbl': 'Mobile Number',
      'booking.mobile.ph': '10-digit mobile number',
      'booking.city.lbl': 'City',
      'booking.city.ph': 'Enter your city name',
      'booking.problem.lbl': 'Concern / Message',
      'booking.problem.ph': 'Briefly describe your concern or inquiry',
      'booking.date.lbl': 'Preferred Date',
      'booking.submit': 'Send Booking via WhatsApp',
      'booking.hint': 'Submitting will open WhatsApp with your formatted message ready to send directly to the temple inbox.',
      'booking.sent': 'Your booking message is ready in WhatsApp — please tap Send in WhatsApp to complete.',

      'contact.eyebrow': 'Contact Details',
      'contact.title': 'How to Reach the Temple',
      'contact.addr.title': 'Temple Address',
      'contact.addr.body': 'Prajapati Vihar Colony,<br>Opposite Patel Marg,<br>New Sanganer Road,<br>Mansarovar, Jaipur,<br>Rajasthan, India',
      'contact.call.text': '+91 9610666669 (Call Temple)',
      'contact.wa.text': 'Message on WhatsApp (+91 9610666669)',
      'contact.map.btn': 'Open in Google Maps',

      'social.eyebrow': 'Connect on Social Media',
      'social.title': 'Follow Our Official Channels',
      'social.fb': 'Official Temple Page',

      // FAQ
      'faq.eyebrow': 'Frequently Asked Questions',
      'faq.title': 'Answers to Common Questions',
      'faq.q1': 'Is there any fee for a darshan & samadhan token at the temple?',
      'faq.a1': 'No, the token for in-person darshan, jhada, and samadhan at the temple is completely free. Devotees simply bring a coconut to receive a free token.',
      'faq.q2': 'Is online video call guidance available for outstation devotees?',
      'faq.a2': 'Yes. For devotees unable to visit the temple in person, video call consultations with Maharaj Ji are available every Sunday and Wednesday from 9:00 AM to 11:00 AM with mandatory advance booking.',
      'faq.q3': 'What is the fee for an online video call booking?',
      'faq.a3': 'The booking fee for an online video call consultation is <strong>₹1100</strong>, payable in advance to confirm your slot.',
      'faq.q4': 'What is the Seven Tuesdays or Saturdays devotional observance?',
      'faq.a4': 'Devotees visit the temple for seven consecutive Tuesdays or Saturdays, light 11 oil lamps (diyas), offer a garland and prasad, and sit in the temple to recite the Hanuman Chalisa seven times before Lord Hanuman.',

      // Footer
      'footer.kicker': 'Jai Shri Ram',
      'footer.title': 'Shri Chintaharan Kale Hanuman Ji Mandir',
      'footer.place': 'Prajapati Vihar Colony, New Sanganer Road, Mansarovar, Jaipur, Rajasthan, India',
      'footer.copy': 'Shri Chintaharan Kale Hanuman Ji Mandir — All Rights Reserved.'
    }
  };

  var GALLERY_ITEMS = [
    { thumb: 'images/hanumanji-thumb.jpg', img: 'images/hanumanji.jpg', hi: 'श्री चिंताहरण काले हनुमान जी — साक्षात् दर्शन', en: 'Shri Chintaharan Kale Hanuman Ji — Sacred Darshan' },
    { thumb: 'images/shringar-thumb.jpg', img: 'images/shringar.jpg', hi: 'पुष्प एवं हरियाली विशेष श्रृंगार', en: 'Floral & Phool Bangla Special Shringar' },
    { thumb: 'images/mukhyadwar-thumb.jpg', img: 'images/mukhyadwar.jpg', hi: 'मंदिर मुख्य द्वार — मानसरोवर, जयपुर', en: 'Temple Main Entrance — Mansarovar, Jaipur' },
    { thumb: 'images/puja-hall-thumb.jpg', img: 'images/puja-hall.jpg', hi: 'मंदिर परिसर एवं सायकालीन आरती दर्शन', en: 'Temple Hall & Evening Aarti Darshan' },
    { thumb: 'images/people-thumb.jpg', img: 'images/people.jpg', hi: 'आरती एवं पूजा में श्रद्धालुजन', en: 'Devotees in Aarti & Puja' },
    { thumb: 'images/mharaj-thumb.jpg', img: 'images/mharaj.jpg', hi: 'श्री श्री 1008 महामंडलेश्वर मनोहर दास जी महाराज', en: 'Shri Shri 1008 Mahamandaleshwar Manohar Das Ji Maharaj' },
    { thumb: 'images/gruji-thumb.jpg', img: 'images/gruji.jpg', hi: 'परम पूज्य सद्गुरुदेव जी महाराज', en: 'Param Pujya Satgurudev Ji Maharaj' },
    { thumb: 'images/gauseva-thumb.jpg', img: 'images/gauseva.jpg', hi: 'गौसेवा एवं पशुधर्म — महाराज जी', en: 'Gau Seva & Compassion — Maharaj Ji' }
  ];

  var WA_PRESET_MESSAGES = {
    hi: {
      general: 'जय श्री राम 🙏\nश्री चिंताहरण काले हनुमान जी मंदिर, मानसरोवर (जयपुर) के संबंध में मुझे दर्शन एवं जानकारी प्राप्त करनी है।',
      booking: 'जय श्री राम 🙏\nमुझे श्री चिंताहरण काले हनुमान जी मंदिर में दर्शन एवं समाधान हेतु बुकिंग के बारे में जानकारी चाहिए।',
      janam: 'जय श्री राम 🙏\nमुझे मंदिर परिसर में जन्मपत्रिका (₹251/-) बनवाने एवं परामर्श (₹1100/-) हेतु जानकारी व समय चाहिए।',
      special: 'जय श्री राम 🙏\nमुझे श्री चिंताहरण काले हनुमान जी मंदिर में विशेष सेवा (चौला / पाठ / पौशाक / सुन्दरकाण्ड / गौधन सेवा) एवं आश्रम कार्यक्रम हेतु जानकारी चाहिए।',
      donation: 'जय श्री राम 🙏\nमुझे श्री अखिल भारतीय वेद वेदांग ज्योतिष स्वाध्याय शोध संस्थान के अन्तर्गत सन्तसेवा / गौसेवा / अन्न सेवा / मन्दिर सेवा (80G) में सहयोग करना है।',
      'seva-1': 'जय श्री राम 🙏\nमैं श्री चिंताहरण काले हनुमान जी मंदिर में "हनुमान जी का चौला" सेवा (दक्षिणा: ₹1100 मात्र) करवाने हेतु इच्छुक हूँ। कृपया मार्गदर्शन करें।',
      'seva-2': 'जय श्री राम 🙏\nमैं श्री चिंताहरण काले हनुमान जी मंदिर में "108 हनुमान चालीसा पाठ" सेवा (दक्षिणा: ₹501 मात्र) करवाने हेतु इच्छुक हूँ। कृपया मार्गदर्शन करें।',
      'seva-3': 'जय श्री राम 🙏\nमैं श्री चिंताहरण काले हनुमान जी मंदिर में "24 घण्टे की रामायण पाठ" सेवा (दक्षिणा: ₹2100 मात्र) करवाने हेतु इच्छुक हूँ। कृपया मार्गदर्शन करें।',
      'seva-4': 'जय श्री राम 🙏\nमैं श्री चिंताहरण काले हनुमान जी मंदिर में "हनुमान जी की पौशाक" सेवा (दक्षिणा: ₹3100 मात्र) अर्पित करने हेतु इच्छुक हूँ। कृपया मार्गदर्शन करें।',
      'seva-5': 'जय श्री राम 🙏\nमैं श्री चिंताहरण काले हनुमान जी मंदिर में "तुलसीदास सुन्दरकाण्ड" पाठ सेवा (दक्षिणा: ₹1100 मात्र) करवाने हेतु इच्छुक हूँ। कृपया मार्गदर्शन करें।',
      'seva-6': 'जय श्री राम 🙏\nमैं श्री चिंताहरण काले हनुमान जी मंदिर में "गौधन चारा सेवा" (दक्षिणा: ₹1500 प्रतिमाह प्रति गाय) में सहयोग करने हेतु इच्छुक हूँ। कृपया मार्गदर्शन करें।'
    },
    en: {
      general: 'Jai Shri Ram 🙏\nI would like to inquire about darshan and services at Shri Chintaharan Kale Hanuman Ji Mandir, Mansarovar, Jaipur.',
      booking: 'Jai Shri Ram 🙏\nI would like to book darshan and samadhan at Shri Chintaharan Kale Hanuman Ji Mandir, Mansarovar, Jaipur.',
      janam: 'Jai Shri Ram 🙏\nI am interested in Janampatrika preparation (₹251/-) and consultation (₹1100/-) at Shri Chintaharan Kale Hanuman Ji Mandir.',
      special: 'Jai Shri Ram 🙏\nI would like to inquire about Special Sevas (Chola / Paath / Poshak / Sundarkand / Gaudhan Seva) and ashram programs at the temple.',
      donation: 'Jai Shri Ram 🙏\nI would like to contribute to Sant Seva / Gau Seva / Anna Seva / Mandir Seva (80G tax-exempt) under Shri Akhil Bharatiya Ved Vedang Jyotish Swadhyay Shodh Sansthan.',
      'seva-1': 'Jai Shri Ram 🙏\nI am interested in offering "Hanuman Ji Chola" Seva (Dakshina: ₹1100 only) at Shri Chintaharan Kale Hanuman Ji Mandir. Please guide me.',
      'seva-2': 'Jai Shri Ram 🙏\nI am interested in booking "108 Hanuman Chalisa Paath" Seva (Dakshina: ₹501 only) at Shri Chintaharan Kale Hanuman Ji Mandir. Please guide me.',
      'seva-3': 'Jai Shri Ram 🙏\nI am interested in booking "24-Hour Ramayana Paath" Seva (Dakshina: ₹2100 only) at Shri Chintaharan Kale Hanuman Ji Mandir. Please guide me.',
      'seva-4': 'Jai Shri Ram 🙏\nI am interested in offering "Hanuman Ji Poshak (Attire)" Seva (Dakshina: ₹3100 only) at Shri Chintaharan Kale Hanuman Ji Mandir. Please guide me.',
      'seva-5': 'Jai Shri Ram 🙏\nI am interested in booking "Tulsidas Sundarkand Paath" Seva (Dakshina: ₹1100 only) at Shri Chintaharan Kale Hanuman Ji Mandir. Please guide me.',
      'seva-6': 'Jai Shri Ram 🙏\nI am interested in contributing to "Gaudhan Fodder Seva" (Dakshina: ₹1500/month per cow) at Shri Chintaharan Kale Hanuman Ji Mandir. Please guide me.'
    }
  };

  /* ---------- Detect initial language ---------- */
  function getUrlLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var l = params.get('lang');
      return (l === 'hi' || l === 'en') ? l : null;
    } catch (e) {
      return null;
    }
  }

  var currentLang = getUrlLang() || readStorage('temple_lang') || 'hi';
  if (currentLang !== 'hi' && currentLang !== 'en') currentLang = 'hi';

  function updateWhatsAppLinks(lang) {
    var msgs = WA_PRESET_MESSAGES[lang] || WA_PRESET_MESSAGES.hi;
    document.querySelectorAll('a[data-wa-type]').forEach(function (anchor) {
      var type = anchor.getAttribute('data-wa-type') || 'general';
      var text = msgs[type] || msgs.general;
      anchor.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text));
    });
  }

  function hydrateLazyImages(container) {
    var imgs = container.querySelectorAll('img[data-src]');
    if (!imgs.length) return;
    if ('IntersectionObserver' in window) {
      var imgObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var src = el.getAttribute('data-src');
            if (src) {
              el.setAttribute('src', src);
              el.removeAttribute('data-src');
            }
            imgObserver.unobserve(el);
          }
        });
      }, { rootMargin: '250px 0px' });
      imgs.forEach(function (img) { imgObserver.observe(img); });
    } else {
      imgs.forEach(function (img) {
        var src = img.getAttribute('data-src');
        if (src) {
          img.setAttribute('src', src);
          img.removeAttribute('data-src');
        }
      });
    }
  }

  function renderGallery(lang) {
    var galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    var suffix = lang === 'en' ? ' — View preview' : ' — फोटो देखें';
    galleryGrid.innerHTML = '';

    GALLERY_ITEMS.forEach(function (item, i) {
      var label = item[lang] || item.hi;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'reveal gallery-item card is-visible' + (item.img ? ' gallery-item--photo' : '');
      btn.style.transitionDelay = (i % 4) * 0.05 + 's';
      btn.setAttribute('aria-label', label + suffix);
      if (item.img) {
        var thumbSrc = item.thumb || item.img;
        btn.innerHTML =
          '<img data-src="' + thumbSrc + '" alt="' + label + '" class="gallery-photo-img" width="420" height="560" loading="lazy" decoding="async">' +
          '<span class="gallery-photo-label">' + label + '</span>';
      } else {
        btn.innerHTML =
          '<svg class="icon-lg text-gold2"><use href="#i-image"/></svg>' +
          '<span>' + label + '</span>';
      }
      btn.addEventListener('click', function () {
        openLightbox(label, item.img);
      });
      galleryGrid.appendChild(btn);
    });

    hydrateLazyImages(galleryGrid);
  }

  function applyLanguage(lang) {
    currentLang = (lang === 'en') ? 'en' : 'hi';
    writeStorage('temple_lang', currentLang);
    document.documentElement.setAttribute('lang', currentLang);

    var dict = TRANSLATIONS[currentLang];

    // Page title via body data-page
    var pageKey = document.body.getAttribute('data-page');
    if (pageKey && dict['title.' + pageKey]) {
      document.title = dict['title.' + pageKey];
    }

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    // Rich HTML content (only trusted static dictionary strings)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    // Image alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    // Language toggle buttons state
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isMatch = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    // Update WhatsApp anchor links & gallery labels in chosen language
    updateWhatsAppLinks(currentLang);
    renderGallery(currentLang);
    syncInternalLinks(currentLang);
  }

  function syncInternalLinks(lang) {
    if (window.location.protocol !== 'file:') return;
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href.indexOf('#') === 0 || href.indexOf('http') === 0 || href.indexOf('tel:') === 0 || href.indexOf('mailto:') === 0) return;
      var parts = href.split('#');
      var base = parts[0].split('?')[0];
      if (base.slice(-5) === '.html') {
        a.setAttribute('href', base + '?lang=' + lang + (parts[1] ? '#' + parts[1] : ''));
      }
    });
  }

  // Bind language buttons
  document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  /* ---------- Year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Light / Dark Theme Toggle ---------- */
  var htmlEl = document.documentElement;
  var iconSun = document.getElementById('icon-sun');
  var iconMoon = document.getElementById('icon-moon');

  function applyTheme(isDark) {
    htmlEl.classList.toggle('dark', isDark);
    writeStorage('temple_theme', isDark ? 'dark' : 'light');
    if (iconSun && iconMoon) {
      iconSun.classList.toggle('hidden', !isDark);
      iconMoon.classList.toggle('hidden', isDark);
    }
  }

  var savedTheme = readStorage('temple_theme');
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(!htmlEl.classList.contains('dark'));
    });
  }

  /* ---------- Sticky Header Scroll State ---------- */
  var header = document.getElementById('site-header');
  function onScrollHeader() {
    if (!header) return;
    if (window.scrollY > 20) header.classList.add('header-scrolled');
    else header.classList.remove('header-scrolled');
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- Mobile Menu ---------- */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var iconMenuOpen = document.getElementById('icon-menu-open');
  var iconMenuClose = document.getElementById('icon-menu-close');

  function closeMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
    if (iconMenuOpen) iconMenuOpen.classList.remove('hidden');
    if (iconMenuClose) iconMenuClose.classList.add('hidden');
  }

  function toggleMenu() {
    if (!mobileMenu || !menuToggle) return;
    var isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    menuToggle.setAttribute('aria-expanded', String(isHidden));
    if (iconMenuOpen) iconMenuOpen.classList.toggle('hidden', isHidden);
    if (iconMenuClose) iconMenuClose.classList.toggle('hidden', !isHidden);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', toggleMenu);
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ---------- Active Nav Sync on Home / Services ---------- */
  var pageName = document.body.getAttribute('data-page');
  var navClickLockUntil = 0;
  var homeNavLinks = document.querySelectorAll('.nav-desktop a[data-i18n="nav.home"], .mobile-nav a[data-i18n="nav.home"]');
  var serviceNavLinks = document.querySelectorAll('.nav-desktop a[data-i18n="nav.services"], .mobile-nav a[data-i18n="nav.services"]');

  function setActiveHomeTab(isServices) {
    if (pageName !== 'home') return;
    homeNavLinks.forEach(function (el) { el.classList.toggle('is-active', !isServices); });
    serviceNavLinks.forEach(function (el) { el.classList.toggle('is-active', isServices); });
  }

  if (pageName === 'home') {
    var sevayenEl = document.getElementById('sevayen');

    var syncHomeNavFromHash = function () {
      var hash = window.location.hash;
      var isServicesHash = hash === '#sevayen' || hash === '#video-call';
      if (isServicesHash) {
        navClickLockUntil = Date.now() + 950;
        setActiveHomeTab(true);
      } else if (hash === '#home' || hash === '') {
        setActiveHomeTab(false);
      }
    };

    syncHomeNavFromHash();
    window.addEventListener('hashchange', syncHomeNavFromHash);

    window.addEventListener('scroll', function () {
      if (!sevayenEl || Date.now() < navClickLockUntil) return;
      var rect = sevayenEl.getBoundingClientRect();
      setActiveHomeTab(rect.top <= 170 && rect.bottom > 170);
    }, { passive: true });
  }

  /* ---------- Smooth Scroll for Same-Page Hash Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id && id.length > 1) {
        if (pageName === 'home') {
          if (id === '#sevayen' || id === '#video-call') {
            navClickLockUntil = Date.now() + 1000;
            setActiveHomeTab(true);
          } else if (id === '#home' || id === '#parichay' || id === '#maharaj') {
            navClickLockUntil = Date.now() + 1000;
            setActiveHomeTab(false);
          }
        }
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
          try { history.pushState(null, '', id); } catch (err) { /* ignore */ }
        }
      }
      closeMenu();
    });
  });

  /* ---------- Scroll Reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Back to Top ---------- */
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    var onScrollTop = function () {
      backToTop.classList.toggle('hidden', window.scrollY < 450);
    };
    onScrollTop();
    window.addEventListener('scroll', onScrollTop, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.faq-item');
      var panel = item.querySelector('.faq-panel');
      var icon = trigger.querySelector('.faq-icon');
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.style.gridTemplateRows = isOpen ? '0fr' : '1fr';
      if (icon) icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    });
  });

  /* ---------- Gallery Lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxCard = document.getElementById('lightbox-card');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxIcon = document.getElementById('lightbox-placeholder-icon');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lastFocused = null;

  function openLightbox(label, imgSrc) {
    if (!lightbox || !lightboxCaption) return;
    lastFocused = document.activeElement;
    lightboxCaption.textContent = label;
    if (lightboxCard && lightboxImg && lightboxIcon) {
      if (imgSrc) {
        lightboxImg.setAttribute('src', imgSrc);
        lightboxImg.alt = label;
        lightboxImg.classList.remove('hidden');
        lightboxIcon.classList.add('hidden');
        lightboxCard.classList.add('lightbox-card--photo');
      } else {
        lightboxImg.removeAttribute('src');
        lightboxImg.classList.add('hidden');
        lightboxIcon.classList.remove('hidden');
        lightboxCard.classList.remove('lightbox-card--photo');
      }
    }
    lightbox.classList.remove('hidden');
    document.body.classList.add('lightbox-open');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    document.body.classList.remove('lightbox-open');
    if (lastFocused) lastFocused.focus();
  }

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
        closeLightbox();
      }
    });
  }

  /* ---------- Booking Form -> Language-Aware WhatsApp Redirect ---------- */
  var bookingForm = document.getElementById('booking-form');
  var bookingNote = document.getElementById('booking-note');

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }

      var name = bookingForm.name.value.trim();
      var mobile = bookingForm.mobile.value.trim();
      var city = bookingForm.city.value.trim();
      var problem = bookingForm.problem.value.trim();
      var date = bookingForm.date.value;
      var serviceSelect = bookingForm.querySelector('#b-service');
      var serviceLabel = serviceSelect
        ? serviceSelect.options[serviceSelect.selectedIndex].text
        : '';

      var message;
      if (currentLang === 'en') {
        message =
          'Jai Shri Ram 🙏\n' +
          'I would like to book darshan / samadhan at Shri Chintaharan Kale Hanuman Ji Mandir, Mansarovar, Jaipur.\n\n' +
          (serviceLabel ? 'Service: ' + serviceLabel + '\n' : '') +
          'Name: ' + name + '\n' +
          'Mobile: ' + mobile + '\n' +
          'City: ' + city + '\n' +
          'Preferred Date: ' + date + '\n' +
          'Concern / Message: ' + problem;
      } else {
        message =
          'जय श्री राम 🙏\n' +
          'मुझे श्री चिंताहरण काले हनुमान जी मंदिर, मानसरोवर (जयपुर) में दर्शन एवं समाधान हेतु बुकिंग करनी है।\n\n' +
          (serviceLabel ? 'सेवा का प्रकार: ' + serviceLabel + '\n' : '') +
          'नाम: ' + name + '\n' +
          'मोबाइल नंबर: ' + mobile + '\n' +
          'शहर: ' + city + '\n' +
          'पसंदीदा तारीख: ' + date + '\n' +
          'समस्या / संदेश: ' + problem;
      }

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
      window.open(url, '_blank', 'noopener,noreferrer');

      if (bookingNote) {
        bookingNote.textContent = TRANSLATIONS[currentLang]['booking.sent'];
      }
      bookingForm.reset();
    });
  }

  /* ---------- Initialize language on load ---------- */
  applyLanguage(currentLang);
})();
