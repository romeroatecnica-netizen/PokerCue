import {LegalAndTrustBundle} from './types';

export const LEGAL_EAST: Record<'ar' | 'hi' | 'ru' | 'zh' | 'ja', LegalAndTrustBundle> = {
  ar: {
    navAbout: 'من نحن',
    footerPrivacy: 'سياسة الخصوصية',
    footerCookies: 'سياسة ملفات الارتباط',
    footerLegal: 'الإشعار القانوني',
    footerContact: 'اتصل بنا',
    footerAbout: 'من نحن',
    footerCookieSettings: 'إعدادات الكوكيز',
    backToTool: 'العودة إلى المدرب والمحاكي',

    editorialOverviewHeading: 'كيف يحسب PokerCue الاحتمالات الحقيقية وعدالة المواجهات متعددة اللاعبين',
    editorialOverviewP1:
      'PokerCue هو مدرب تعليمي لاحتمالات البوكر ومختبر حتمي لحساب العدالة يعمل بالكامل داخل متصفحك دون خوادم خارجية أو رهانات بأموال حقيقية.',
    editorialOverviewP2:
      'بدلاً من الجداول الثابتة للاعبين فقط، يجمع PokerCue بين عدد اللاعبين النشطين (2 إلى 9) والأوراق المستبعدة ونسب الرهان لمعايرة قراراتك الرياضية بدقة.',
    workedExampleHeading: 'مثال تطبيقي: سحب اللون الأعلى أمام 3 لاعبين',
    workedExampleBody:
      'لنفترض أنك تحمل A♥ K♥ على لوحة T♥ 7♥ 2♣ في رهان كلي قدره 100 أمام مجاراة بقيمة 35:',
    workedExampleBullets: [
      'الأوتس الدقيقة: 9 أوراق قلب متبقية من أصل 47 ورقة مخفية تمنحك 34.97% حتى الريفر (مقابل 36.0% وفق قاعدة الضرب في 4).',
      'نسبة تعادل الرهان: دفع 35 في رهان إجمالي 135 يتطلب 35 / 135 = 25.93% كحد أدنى.',
      'القرار الرياضي: مع ورقتين عاليتين حيتين تبلغ عدالتك ~44%–48%، ما يجعل المجاراة مربحة (+EV).',
    ],

    aboutTitle: 'عن PokerCue و Bastelar',
    aboutLead: 'استوديو مستقل لأدوات الرياضيات التعليمية والبرمجيات التفاعلية مقره إسبانيا.',
    aboutParagraphs: [
      'يطور مشروع Bastelar (bastelar.com) في مدريد، إسبانيا أدوات ويب سريعة ومستقلة تجعل حساب الاحتمالات والتوافقيات متاحاً مجاناً للجميع.',
      'صُمم PokerCue كأداة تعليمية بحتة دون أي مراهنات أو إيداعات أو ألعاب أموال حقيقية، مع التركيز على الأوتس وتبادل الأوراق وعدالة الطاولات.',
      'تخضع جميع الصيغ والمحاكاة للتحقق الرياضي الصارم وتُراجع عبر جميع اللغات العشر المدعومة.',
    ],
    aboutPrinciplesTitle: 'المبادئ التحريرية والتقنية',
    aboutPrinciples: [
      'حسابات TypeScript حتمية 100% داخل المتصفح.',
      'غرض تعليمي وتحليلي خالص دون أي مراهنة بأموال حقيقية.',
      'شفافية كاملة تعرض القاعدة الذهنية السريعة والنسبة الرياضية الدقيقة معاً.',
    ],

    privacyTitle: 'سياسة الخصوصية',
    privacyUpdated: 'آخر تحديث: ديسمبر 2026',
    privacySections: [
      {
        heading: '1. مراقب البيانات والمعالجة المحلية',
        paragraphs: [
          'تعمل منصة PokerCue (https://pokercue.bastelar.com) التابعة لمشروع Bastelar (bastelar.com، مدريد، إسبانيا) محلياً على جهازك باستخدام localStorage. للتواصل: contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. إعلانات Google AdSense وملفات تعريف الارتباط',
        paragraphs: [
          'يستخدم هذا الموقع خدمة Google AdSense. يستخدم الموردون الخارجيون، بمن فيهم Google، ملفات تعريف الارتباط (مثل ملف تعريف ارتباط DoubleClick) لعرض الإعلانات بناءً على زيارات المستخدم السابقة لهذا الموقع أو لمواقع أخرى على الإنترنت.',
          'يمكّن استخدام ملفات تعريف الارتباط الإعلانية شركة Google وشركاءها من عرض الإعلانات للمستخدمين استناداً إلى زيارتهم لموقع bastelar.com / pokercue.bastelar.com أو مواقع أخرى.',
          'يمكنك إلغاء الاشتراك في الإعلانات المخصصة في أي وقت عبر إعدادات إعلانات Google أو موقع aboutads.info أدناه.',
        ],
      },
      {
        heading: '3. روابط التسويق بالعمولة (Amazon إسبانيا)',
        paragraphs: [
          'تتجه روابط الأدوات والكتب التعليمية إلى Amazon.es عبر المعرف tag=bastelar-21.',
        ],
      },
      {
        heading: '4. حقوق الخصوصية (RGPD)',
        paragraphs: [
          'يمكنك ممارسة حقوق الوصول والتصحيح والحذف والاعتراض وسحب الموافقة في أي وقت عبر contacto@bastelar.com.',
        ],
      },
    ],
    privacyAdSenseOptOutLabel: 'إلغاء الإعلانات المخصصة عبر إعدادات إعلانات Google (adssettings.google.com)',
    privacyAboutAdsLabel: 'إدارة ملفات تعريف ارتباط الأطراف الثالثة عبر aboutads.info',

    cookiesTitle: 'سياسة ملفات تعريف الارتباط',
    cookiesUpdated: 'آخر تحديث: ديسمبر 2026',
    cookiesIntro:
      'يستخدم PokerCue التخزين المحلي الضروري لحفظ تقدمك، وبموجب موافقتك في المنطقة الاقتصادية الأوروبية والمملكة المتحدة يستخدم ملفات تعريف الارتباط الإعلانية من Google AdSense.',
    cookiesTableHeaders: ['الاسم / المزود', 'الفئة', 'الغرض', 'المدة'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', 'ضروري', 'حفظ الإحصائيات والملاحظات والمحاكاة محلياً.', 'دائم'],
      ['pokercue_lang (Bastelar)', 'ضروري', 'تذكر لغة الواجهة المختارة.', 'دائم'],
      ['pokercue_consent_v1 (Bastelar)', 'ضروري', 'تخزين تفضيلات الموافقة RGPD.', '12 شهراً'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', 'إعلاني', 'عرض الإعلانات وتخصيصها بعد الموافقة.', 'حتى 13 شهراً'],
      ['Amazon.es (tag=bastelar-21)', 'شريك تابع', 'تتبع الإحالة عند النقر على روابط Amazon.es فقط.', '24 ساعة'],
    ],
    cookiesManageTitle: 'إدارة تفضيلات ملفات الارتباط',
    cookiesManageBody: 'يمكنك تعديل أو سحب موافقتك على ملفات الارتباط الإعلانية في أي وقت.',
    cookiesManageBtn: 'إعدادات الكوكيز',

    legalTitle: 'الإشعار القانوني',
    legalUpdated: 'آخر تحديث: ديسمبر 2026',
    legalIdentityTitle: 'هوية المسؤول عن الموقع',
    legalIdentityItems: [
      {label: 'المالك والمشروع', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: 'المقر', value: 'مدريد، إسبانيا'},
      {label: 'البريد الإلكتروني', value: 'contacto@bastelar.com'},
      {label: 'النطاق الفرعي', value: 'https://pokercue.bastelar.com'},
      {label: 'النشاط', value: 'أداة تعليمية وتحليلية لاحتمالات الرياضيات (بدون مراهنات)'},
    ],
    legalSections: [
      {heading: '1. الغرض التعليمي', body: 'لا توجد أي مراهنات بأموال حقيقية على هذا الموقع.'},
      {heading: '2. الملكية الفكرية', body: 'جميع الخوارزميات والنصوص والرسوم مملوكة لمشروع Bastelar (bastelar.com).'},
      {heading: '3. القانون المعمول به', body: 'يخضع هذا الإشعار للقانون الإسباني (LSSI-CE) وقوانين الاتحاد الأوروبي.'},
    ],

    contactTitle: 'اتصل بـ Bastelar و PokerCue',
    contactIntro: 'للدعم الفني أو الاقتراحات أو طلبات الخصوصية، استخدم النموذج أو راسل contacto@bastelar.com.',
    contactReasonsTitle: 'مواضيع التواصل',
    contactReasons: [
      'الدعم الفني وملاحظات التوافق.',
      'اقتراحات تدريبات رياضية وملاحظات الترجمة.',
      'حقوق الخصوصية (RGPD) والاستفسارات القانونية.',
    ],
    contactDirectEmailLabel: 'البريد الإلكتروني المباشر',
    contactFormName: 'الاسم',
    contactFormEmail: 'البريد الإلكتروني',
    contactFormTopic: 'الموضوع',
    contactTopics: ['دعم فني', 'اقتراحات ورياضيات', 'الخصوصية وحقوق RGPD', 'استفسار قانوني'],
    contactFormMessage: 'الرسالة',
    contactFormSubmit: 'إرسال عبر البريد الإلكتروني',
    contactFormSuccess: 'تم تجهيز رسالتك إلى contacto@bastelar.com في برنامج البريد.',
    contactFormError: 'يرجى إدخال الاسم وبريد صحيح ورسالة لا تقل عن 10 أحرف.',
    contactCopyEmailBtn: 'نسخ البريد',
    contactEmailCopied: 'تم نسخ contacto@bastelar.com',

    cmpTitle: 'الخصوصية وتفضيلات ملفات الارتباط (RGPD)',
    cmpBody:
      'يستخدم PokerCue تخزيناً ضرورياً لحفظ تقدمك وملفات Google AdSense لعرض الإعلانات. يمكنك القبول أو رفض غير الضروري أو التخصيص.',
    cmpAcceptAll: 'قبول الكل',
    cmpRejectNonEssential: 'رفض غير الضروري',
    cmpConfigure: 'تخصيص',
    cmpSavePreferences: 'حفظ التفضيلات',
    cmpNecessaryLabel: 'تخزين تقني ضروري',
    cmpNecessaryDesc: 'مطلوب لحفظ الإحصائيات واللغة واختيار الموافقة.',
    cmpAdvertisingLabel: 'الإعلانات (Google AdSense)',
    cmpAdvertisingDesc: 'يتيح لـ Google وشركائها استخدام ملفات الارتباط (بما فيها DoubleClick) لعرض الإعلانات.',
    cmpPrivacyLinkText: 'سياسة الخصوصية',
    cmpCookiesLinkText: 'سياسة الكوكيز',
  },

  hi: {
    navAbout: 'हमारे बारे में',
    footerPrivacy: 'गोपनीयता नीति',
    footerCookies: 'कुकी नीति',
    footerLegal: 'कानूनी सूचना',
    footerContact: 'संपर्क करें',
    footerAbout: 'हमारे बारे में',
    footerCookieSettings: 'कुकी सेटिंग्स',
    backToTool: 'ट्रेनर और सिम्युलेटर पर लौटें',

    editorialOverviewHeading: 'PokerCue वास्तविक टेबल ऑड्स और मल्टीवे इक्विटी की गणना कैसे करता है',
    editorialOverviewP1:
      'PokerCue एक शैक्षिक पोकर प्रायिकता ट्रेनर और डिटरमिनिस्टिक इक्विटी लैब है जो बिना किसी बाहरी सर्वर या वास्तविक पैसे के दांव के पूरी तरह आपके ब्राउज़र में चलता है।',
    editorialOverviewP2:
      'केवल दो खिलाड़ियों के चार्ट के विपरीत, PokerCue एक साथ 2–9 सक्रिय खिलाड़ियों, ज्ञात डेड कार्ड और पॉट ऑड्स को ध्यान में रखकर सटीक गणितीय अभ्यास कराता है।',
    workedExampleHeading: 'व्यावहारिक उदाहरण: 3 खिलाड़ियों के विरुद्ध नट फ्लश ड्रॉ',
    workedExampleBody:
      'मान लें आपके पास T♥ 7♥ 2♣ फ्लॉप पर A♥ K♥ है और 100 के पॉट में 35 चिप्स की बेट को कॉल करना है:',
    workedExampleBullets: [
      'सटीक आउट्स: 47 अनदेखे कार्ड में से 9 हार्ट्स रिवर तक 34.97% संभावना देते हैं (4 के नियम से 36.0%)।',
      'पॉट ऑड्स ब्रेक-ईवन: 135 के कुल पॉट में 35 कॉल करने के लिए 35 / 135 = 25.93% इक्विटी आवश्यक है।',
      'निर्णय: दो जीवित ओवरकार्ड्स के साथ आपकी मल्टीवे इक्विटी ~44%–48% रहती है, जिससे कॉल करना +EV है।',
    ],

    aboutTitle: 'PokerCue और Bastelar के बारे में',
    aboutLead: 'स्पेन से संचालित स्वतंत्र गणितीय शिक्षा और वेब टूल्स स्टूडियो।',
    aboutParagraphs: [
      'Bastelar (bastelar.com), मैड्रिड, स्पेन में स्थित एक स्वतंत्र वेब इंजीनियरिंग परियोजना है जो प्रायिकता और कॉम्बिनेटरिक्स सीखने के लिए तेज़ ब्राउज़र टूल बनाती है।',
      'PokerCue विशुद्ध रूप से शैक्षिक है और इसमें कोई जुआ, जमा या वास्तविक धन लेनदेन नहीं होता है।',
      'सभी सूत्र सटीक कॉम्बिनेटरिक्स (47/46 शेष कार्ड) के विरुद्ध सत्यापित हैं और 10 भाषाओं में उपलब्ध हैं।',
    ],
    aboutPrinciplesTitle: 'संपादकीय और तकनीकी मानक',
    aboutPrinciples: [
      'ब्राउज़र में 100% डिटरमिनिस्टिक TypeScript गणना।',
      'केवल शैक्षिक उपयोग, कोई वास्तविक पैसे का दांव नहीं।',
      'मानसिक शॉर्टकट और सटीक प्रतिशत दोनों का पारदर्शी प्रदर्शन।',
    ],

    privacyTitle: 'गोपनीयता नीति',
    privacyUpdated: 'अंतिम अद्यतन: दिसंबर 2026',
    privacySections: [
      {
        heading: '1. डेटा नियंत्रक और स्थानीय संग्रहण',
        paragraphs: [
          'PokerCue (https://pokercue.bastelar.com), Bastelar (bastelar.com, मैड्रिड, स्पेन) का हिस्सा है और आपके प्रशिक्षण आँकड़े केवल आपके ब्राउज़र के localStorage में सहेजता है। संपर्क: contacto@bastelar.com।',
        ],
      },
      {
        heading: '2. Google AdSense और तृतीय-पक्ष विज्ञापन कुकीज़',
        paragraphs: [
          'यह वेबसाइट विज्ञापन दिखाने के लिए Google AdSense का उपयोग करती है। Google सहित तृतीय-पक्ष विक्रेता इस वेबसाइट या इंटरनेट पर अन्य वेबसाइटों पर उपयोगकर्ता की पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ (जैसे DoubleClick कुकी) का उपयोग करते हैं।',
          'विज्ञापन कुकीज़ का उपयोग Google और उसके भागीदारों को bastelar.com / pokercue.bastelar.com और अन्य साइटों की विज़िट के आधार पर विज्ञापन दिखाने में सक्षम बनाता है।',
          'उपयोगकर्ता नीचे दिए गए Google विज्ञापन सेटिंग्स या aboutads.info लिंक के माध्यम से वैयक्तिकृत विज्ञापन बंद कर सकते हैं।',
        ],
      },
      {
        heading: '3. संबद्ध लिंक (Amazon स्पेन)',
        paragraphs: ['अध्ययन सामग्री लिंक Amazon.es पर tag=bastelar-21 के साथ जाते हैं।'],
      },
      {
        heading: '4. GDPR अधिकार',
        paragraphs: ['पहुँच, सुधार, विलोपन और सहमति वापस लेने के लिए contacto@bastelar.com पर संपर्क करें।'],
      },
    ],
    privacyAdSenseOptOutLabel: 'Google विज्ञापन सेटिंग्स (adssettings.google.com) पर वैयक्तिकृत विज्ञापन बंद करें',
    privacyAboutAdsLabel: 'aboutads.info पर तृतीय-पक्ष विज्ञापन कुकीज़ प्रबंधित करें',

    cookiesTitle: 'कुकी नीति',
    cookiesUpdated: 'अंतिम अद्यतन: दिसंबर 2026',
    cookiesIntro:
      'PokerCue आपकी सेटिंग्स के लिए आवश्यक स्थानीय संग्रहण और आपकी सहमति से Google AdSense विज्ञापन कुकीज़ का उपयोग करता है।',
    cookiesTableHeaders: ['नाम / प्रदाता', 'श्रेणी', 'उद्देश्य', 'अवधि'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', 'आवश्यक', 'प्रशिक्षण आँकड़े और नोट्स स्थानीय रूप से सहेजता है।', 'स्थायी'],
      ['pokercue_lang (Bastelar)', 'आवश्यक', 'चुनी गई भाषा याद रखता है।', 'स्थायी'],
      ['pokercue_consent_v1 (Bastelar)', 'आवश्यक', 'GDPR सहमति विकल्प सहेजता है।', '12 महीने'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', 'विज्ञापन', 'सहमति मिलने पर विज्ञापन प्रदर्शन।', '13 महीने तक'],
      ['Amazon.es (tag=bastelar-21)', 'संबद्ध', 'Amazon.es लिंक क्लिक करने पर एट्रिब्यूशन।', '24 घंटे'],
    ],
    cookiesManageTitle: 'कुकी प्राथमिकताएं प्रबंधित करें',
    cookiesManageBody: 'आप किसी भी समय गैर-आवश्यक विज्ञापन कुकीज़ को स्वीकार या अस्वीकार कर सकते हैं।',
    cookiesManageBtn: 'कुकी प्राथमिकताएं खोलें',

    legalTitle: 'कानूनी सूचना',
    legalUpdated: 'अंतिम अद्यतन: दिसंबर 2026',
    legalIdentityTitle: 'वेबसाइट स्वामी पहचान',
    legalIdentityItems: [
      {label: 'स्वामी / परियोजना', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: 'स्थान', value: 'मैड्रिड, स्पेन'},
      {label: 'ईमेल', value: 'contacto@bastelar.com'},
      {label: 'डोमेन', value: 'https://pokercue.bastelar.com'},
      {label: 'गतिविधि', value: 'शैक्षिक प्रायिकता सॉफ्टवेयर (कोई जुआ नहीं)'},
    ],
    legalSections: [
      {heading: '1. शैक्षिक उद्देश्य', body: 'यहाँ कोई वास्तविक धन का जुआ या दांव नहीं होता है।'},
      {heading: '2. बौद्धिक संपदा', body: 'सभी एल्गोरिदम और सामग्री Bastelar (bastelar.com) की संपत्ति हैं।'},
      {heading: '3. लागू कानून', body: 'स्पेनिश कानून (LSSI-CE) और EU नियमों द्वारा शासित।'},
    ],

    contactTitle: 'Bastelar और PokerCue से संपर्क करें',
    contactIntro: 'तकनीकी सहायता, सुझाव या GDPR गोपनीयता अनुरोध के लिए फॉर्म भरें या contacto@bastelar.com पर लिखें।',
    contactReasonsTitle: 'संपर्क के कारण',
    contactReasons: ['तकनीकी सहायता और बग रिपोर्ट।', 'गणित गाइड या अभ्यास सुझाव।', 'गोपनीयता और कानूनी पूछताछ।'],
    contactDirectEmailLabel: 'सीधा ईमेल',
    contactFormName: 'नाम',
    contactFormEmail: 'ईमेल',
    contactFormTopic: 'विषय',
    contactTopics: ['तकनीकी सहायता', 'सुझाव और गणित', 'गोपनीयता और GDPR', 'कानूनी सूचना'],
    contactFormMessage: 'संदेश',
    contactFormSubmit: 'ईमेल से भेजें',
    contactFormSuccess: 'contacto@bastelar.com के लिए आपका ईमेल तैयार कर दिया गया है।',
    contactFormError: 'कृपया नाम, मान्य ईमेल और कम से कम 10 अक्षरों का संदेश दर्ज करें।',
    contactCopyEmailBtn: 'ईमेल कॉपी करें',
    contactEmailCopied: 'contacto@bastelar.com कॉपी हो गया',

    cmpTitle: 'गोपनीयता और कुकी प्राथमिकताएं (GDPR)',
    cmpBody:
      'PokerCue प्रगति सहेजने के लिए आवश्यक स्थानीय संग्रहण और विज्ञापनों के लिए Google AdSense कुकीज़ का उपयोग करता है।',
    cmpAcceptAll: 'सभी स्वीकार करें',
    cmpRejectNonEssential: 'गैर-आवश्यक अस्वीकार करें',
    cmpConfigure: 'कॉन्फ़िगर करें',
    cmpSavePreferences: 'प्राथमिकताएं सहेजें',
    cmpNecessaryLabel: 'आवश्यक संग्रहण',
    cmpNecessaryDesc: 'स्थानीय आँकड़ों, भाषा और सहमति स्थिति के लिए अनिवार्य।',
    cmpAdvertisingLabel: 'विज्ञापन (Google AdSense)',
    cmpAdvertisingDesc: 'Google और भागीदारों को विज्ञापन के लिए कुकीज़ (DoubleClick सहित) उपयोग करने देता है।',
    cmpPrivacyLinkText: 'गोपनीयता नीति',
    cmpCookiesLinkText: 'कुकी नीति',
  },

  ru: {
    navAbout: 'О проекте',
    footerPrivacy: 'Конфиденциальность',
    footerCookies: 'Файлы Cookie',
    footerLegal: 'Правовая информация',
    footerContact: 'Контакты',
    footerAbout: 'О проекте',
    footerCookieSettings: 'Настройки Cookie',
    backToTool: 'Вернуться к тренажёру',

    editorialOverviewHeading: 'Как PokerCue вычисляет реальные шансы и мультивей-эквити',
    editorialOverviewP1:
      'PokerCue — это образовательный тренажёр покерных вероятностей и детерминированный симулятор эквити, полностью работающий в браузере без серверов и игры на реальные деньги.',
    editorialOverviewP2:
      'В отличие от таблиц только для хедз-апа, PokerCue одновременно учитывает от 2 до 9 игроков, известные мёртвые карты, сбросы и пот-оддсы.',
    workedExampleHeading: 'Практический пример: натс флеш-дро в 3-вей банке',
    workedExampleBody:
      'Допустим, у вас A♥ K♥ на флопе T♥ 7♥ 2♣ в банке 100 фишек против ставки 35 фишек:',
    workedExampleBullets: [
      'Точные ауты: 9 оставшихся червей из 47 неизвестных карт дают 34,97% до ривера (против 36,0% по правилу 4).',
      'Порог пот-оддсов: колл 35 в банк 135 требует минимум 35 / 135 = 25,93% эквити.',
      'Решение: с двумя живыми оверкартами эквити достигает ~44%–48%, что делает колл уверенно +EV.',
    ],

    aboutTitle: 'О проекте PokerCue и Bastelar',
    aboutLead: 'Независимая студия образовательных математических веб-инструментов из Испании.',
    aboutParagraphs: [
      'Bastelar (bastelar.com, Мадрид, Испания) создаёт быстрые автономные браузерные инструменты для изучения теории вероятностей и комбинаторики.',
      'PokerCue предназначен исключительно для обучения: на сайте нет ставок, депозитов или азартных игр на реальные деньги.',
      'Все расчёты проверяются точными комбинаторными формулами (47/46 неизвестных карт) и поддерживаются на 10 языках.',
    ],
    aboutPrinciplesTitle: 'Принципы работы',
    aboutPrinciples: [
      '100% детерминированные вычисления на TypeScript в браузере.',
      'Строго образовательная направленность без азартных игр.',
      'Прозрачное сравнение устных правил и точных процентов.',
    ],

    privacyTitle: 'Политика конфиденциальности',
    privacyUpdated: 'Обновлено: декабрь 2026',
    privacySections: [
      {
        heading: '1. Оператор и локальное хранение',
        paragraphs: [
          'PokerCue (https://pokercue.bastelar.com), проект Bastelar (bastelar.com, Мадрид, Испания), хранит статистику и заметки исключительно в localStorage вашего браузера. Контакт по GDPR: contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. Google AdSense и рекламные файлы cookie',
        paragraphs: [
          'На этом сайте используется Google AdSense. Сторонние поставщики, включая Google, используют файлы cookie (например, cookie DoubleClick) для показа объявлений с учётом предыдущих посещений пользователем этого или других сайтов.',
          'Использование рекламных cookie позволяет Google и его партнёрам показывать объявления на основе посещений bastelar.com / pokercue.bastelar.com и других ресурсов в Интернете.',
          'Пользователи могут отключить персонализированную рекламу в настройках рекламы Google или на сайте aboutads.info по ссылкам ниже.',
        ],
      },
      {
        heading: '3. Партнёрские ссылки (Amazon Испания)',
        paragraphs: ['Ссылки на учебные материалы ведут на Amazon.es с идентификатором tag=bastelar-21.'],
      },
      {
        heading: '4. Ваши права по GDPR',
        paragraphs: ['Вы можете запросить доступ, исправление, удаление или отозвать согласие через contacto@bastelar.com.'],
      },
    ],
    privacyAdSenseOptOutLabel: 'Отключить персонализацию рекламы на adssettings.google.com',
    privacyAboutAdsLabel: 'Управление сторонними cookie на aboutads.info',

    cookiesTitle: 'Политика в отношении файлов Cookie',
    cookiesUpdated: 'Обновлено: декабрь 2026',
    cookiesIntro:
      'PokerCue использует техническое локальное хранилище и, с вашего согласия в ЕЭЗ/ЕС, рекламные файлы cookie Google AdSense.',
    cookiesTableHeaders: ['Название / Провайдер', 'Категория', 'Назначение', 'Срок'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', 'Необходимые', 'Сохраняет статистику, заметки и сохранённые раздачи.', 'Постоянно'],
      ['pokercue_lang (Bastelar)', 'Необходимые', 'Запоминает выбранный язык.', 'Постоянно'],
      ['pokercue_consent_v1 (Bastelar)', 'Необходимые', 'Хранит ваш выбор согласия GDPR.', '12 месяцев'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', 'Рекламные', 'Показ и персонализация объявлений при согласии.', 'До 13 месяцев'],
      ['Amazon.es (tag=bastelar-21)', 'Партнёрские', 'Учёт перехода при клике на Amazon.es.', '24 часа'],
    ],
    cookiesManageTitle: 'Управление настройками Cookie',
    cookiesManageBody: 'Вы можете изменить или отозвать согласие в любой момент.',
    cookiesManageBtn: 'Настроить Cookie',

    legalTitle: 'Правовая информация',
    legalUpdated: 'Обновлено: декабрь 2026',
    legalIdentityTitle: 'Сведения о владельце',
    legalIdentityItems: [
      {label: 'Владелец', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: 'Город / Страна', value: 'Мадрид, Испания'},
      {label: 'Email', value: 'contacto@bastelar.com'},
      {label: 'Поддомен', value: 'https://pokercue.bastelar.com'},
      {label: 'Деятельность', value: 'Образовательный калькулятор вероятностей (без азартных игр)'},
    ],
    legalSections: [
      {heading: '1. Образовательный статус', body: 'На сайте не проводятся ставки на реальные деньги.'},
      {heading: '2. Интеллектуальная собственность', body: 'Код, графика и тексты принадлежат Bastelar (bastelar.com).'},
      {heading: '3. Применимое право', body: 'Регулируется законодательством Испании (LSSI-CE) и нормами ЕС.'},
    ],

    contactTitle: 'Контакты — Bastelar и PokerCue',
    contactIntro: 'Вопросы по математике, техническая поддержка или запросы GDPR: напишите через форму или на contacto@bastelar.com.',
    contactReasonsTitle: 'По каким вопросам писать',
    contactReasons: ['Техническая поддержка и ошибки.', 'Идеи для сценариев и формул.', 'Конфиденциальность (GDPR) и юридические вопросы.'],
    contactDirectEmailLabel: 'Прямой Email',
    contactFormName: 'Имя',
    contactFormEmail: 'Email',
    contactFormTopic: 'Тема',
    contactTopics: ['Техническая поддержка', 'Предложения и математика', 'Приватность и GDPR', 'Правовые вопросы'],
    contactFormMessage: 'Сообщение',
    contactFormSubmit: 'Отправить по Email',
    contactFormSuccess: 'Ваш почтовый клиент подготовлен для отправки письма на contacto@bastelar.com.',
    contactFormError: 'Укажите имя, корректный email и сообщение не короче 10 символов.',
    contactCopyEmailBtn: 'Копировать Email',
    contactEmailCopied: 'contacto@bastelar.com скопирован',

    cmpTitle: 'Настройки конфиденциальности и Cookie (GDPR)',
    cmpBody:
      'PokerCue использует необходимое локальное хранилище и файлы cookie Google AdSense для показа рекламы. Вы можете принять все, отклонить необязательные или настроить выбор.',
    cmpAcceptAll: 'Принять все',
    cmpRejectNonEssential: 'Отклонить необязательные',
    cmpConfigure: 'Настроить',
    cmpSavePreferences: 'Сохранить выбор',
    cmpNecessaryLabel: 'Необходимое хранилище',
    cmpNecessaryDesc: 'Требуется для сохранения статистики, языка и статуса согласия.',
    cmpAdvertisingLabel: 'Реклама (Google AdSense)',
    cmpAdvertisingDesc: 'Позволяет Google и партнёрам использовать cookie (включая DoubleClick) для рекламы.',
    cmpPrivacyLinkText: 'Конфиденциальность',
    cmpCookiesLinkText: 'Политика Cookie',
  },

  zh: {
    navAbout: '关于我们',
    footerPrivacy: '隐私政策',
    footerCookies: 'Cookie 政策',
    footerLegal: '法律声明',
    footerContact: '联系我们',
    footerAbout: '关于我们',
    footerCookieSettings: 'Cookie 设置',
    backToTool: '返回训练与模拟器',

    editorialOverviewHeading: 'PokerCue 如何计算真实牌桌概率与多人底池胜率',
    editorialOverviewP1:
      'PokerCue 是一款完全在浏览器本地运行的扑克概率训练器与确定性胜率实验室，无需外部服务器，也不涉及任何真钱赌博。',
    editorialOverviewP2:
      '与传统单挑概率表不同，PokerCue 同时考虑 2 至 9 名活跃玩家、已知废牌或弃牌以及底池赔率，帮助您校准真实的数学直觉。',
    workedExampleHeading: '实战算例：3 人底池中的坚果同花听牌',
    workedExampleBody:
      '假设您在 T♥ 7♥ 2♣ 翻牌面手持 A♥ K♥，当前底池 100 筹码，面对 35 筹码下注：',
    workedExampleBullets: [
      '精确补牌：47 张未知牌中剩余 9 张红桃，到河牌的精确成牌率为 34.97%（四二法则估算为 36.0%）。',
      '底池赔率盈亏平衡点：跟注 35 争夺 135 总底池需要 35 / 135 = 25.93% 的胜率。',
      '多人胜率与决策：配合两张活高牌，您的摊牌总胜率约为 44%–48%，属于明确的正期望 (+EV) 跟注。',
    ],

    aboutTitle: '关于 PokerCue 与 Bastelar',
    aboutLead: '总部位于西班牙的独立数学教育软件与网页工具工作室。',
    aboutParagraphs: [
      'Bastelar (bastelar.com) 位于西班牙马德里，致力于构建快速、自主运行的浏览器概率与组合数学教学工具。',
      'PokerCue 纯粹用于数学与概率训练，不提供真钱投注、充值或在线博彩服务。',
      '所有计算均经过精确组合验证（47/46 张剩余牌分母及 5/6/7 张牌型评估），并提供 10 种语言版本。',
    ],
    aboutPrinciplesTitle: '内容与工程准则',
    aboutPrinciples: [
      '100% 客户端确定性 TypeScript 计算。',
      '纯教育分析用途，无真钱交易。',
      '同时展示心算捷径与精确数学结果。',
    ],

    privacyTitle: '隐私政策',
    privacyUpdated: '最后更新：2026 年 12 月',
    privacySections: [
      {
        heading: '1. 数据控制方与本地存储',
        paragraphs: [
          'PokerCue (https://pokercue.bastelar.com) 隶属于 Bastelar (bastelar.com，西班牙马德里)，所有训练记录仅保存在您浏览器的 localStorage 中。联系邮箱：contacto@bastelar.com。',
        ],
      },
      {
        heading: '2. Google AdSense 与第三方广告 Cookie',
        paragraphs: [
          '本网站使用 Google AdSense 展示广告。包括 Google 在内的第三方供应商会使用 Cookie（例如 DoubleClick Cookie），根据用户此前对本网站或互联网上其他网站的访问情况投放广告。',
          'Google 使用广告 Cookie 使其及其合作伙伴能够根据用户对 bastelar.com / pokercue.bastelar.com 及其他网站的访问情况向用户展示广告。',
          '您可以随时访问下方的 Google 广告设置或 aboutads.info 选择停用个性化广告。',
        ],
      },
      {
        heading: '3. 联盟推荐链接（Amazon 西班牙）',
        paragraphs: ['学习参考书与实体桌面器材链接指向 Amazon.es 并附带标识 tag=bastelar-21。'],
      },
      {
        heading: '4. GDPR 隐私权利',
        paragraphs: ['您可通过 contacto@bastelar.com 行使访问、更正、删除或撤回同意的权利。'],
      },
    ],
    privacyAdSenseOptOutLabel: '在 Google 广告设置 (adssettings.google.com) 中停用个性化广告',
    privacyAboutAdsLabel: '在 aboutads.info 管理第三方广告 Cookie',

    cookiesTitle: 'Cookie 政策',
    cookiesUpdated: '最后更新：2026 年 12 月',
    cookiesIntro:
      'PokerCue 使用必要的本地存储保存学习进度，并在欧盟/英国征得您的同意后使用 Google AdSense 广告 Cookie。',
    cookiesTableHeaders: ['名称 / 提供方', '类别', '用途', '有效期'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', '必要', '在本地保存训练数据、笔记与模拟牌局。', '长期（本地）'],
      ['pokercue_lang (Bastelar)', '必要', '记住您选择的界面语言。', '长期（本地）'],
      ['pokercue_consent_v1 (Bastelar)', '必要', '保存 GDPR 同意选择与时间戳。', '12 个月'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', '广告', '在获同意后用于广告投放与频次控制。', '最长 13 个月'],
      ['Amazon.es (tag=bastelar-21)', '联盟归因', '仅在点击 Amazon.es 链接时记录归因。', '24 小时'],
    ],
    cookiesManageTitle: '管理 Cookie 偏好',
    cookiesManageBody: '您可随时修改或撤回对非必要广告 Cookie 的同意。',
    cookiesManageBtn: '打开 Cookie 设置',

    legalTitle: '法律声明',
    legalUpdated: '最后更新：2026 年 12 月',
    legalIdentityTitle: '运营主体信息 (LSSI-CE)',
    legalIdentityItems: [
      {label: '运营方', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: '所在地', value: '西班牙 马德里'},
      {label: '联系邮箱', value: 'contacto@bastelar.com'},
      {label: '子域名', value: 'https://pokercue.bastelar.com'},
      {label: '性质', value: '教育类概率数学模拟工具（非博彩平台）'},
    ],
    legalSections: [
      {heading: '1. 教育目的', body: '本工具不涉及任何真钱投注或现金交易。'},
      {heading: '2. 知识产权', body: '代码、SVG 图表与多语言文档版权归 Bastelar (bastelar.com) 所有。'},
      {heading: '3. 适用法律', body: '受西班牙 LSSI-CE 及欧盟相关法律管辖。'},
    ],

    contactTitle: '联系 Bastelar 与 PokerCue',
    contactIntro: '如需技术支持、提出改进建议或行使 GDPR 隐私权利，请使用表单或发送邮件至 contacto@bastelar.com。',
    contactReasonsTitle: '常见联系事由',
    contactReasons: ['技术支持与浏览器兼容性反馈。', '新增训练题型或数学指南建议。', '隐私保护 (GDPR) 与法律事务咨询。'],
    contactDirectEmailLabel: '官方联系邮箱',
    contactFormName: '姓名',
    contactFormEmail: '电子邮箱',
    contactFormTopic: '主题',
    contactTopics: ['技术支持', '建议与数学反馈', '隐私与 GDPR 权利', '法律声明'],
    contactFormMessage: '留言内容',
    contactFormSubmit: '通过邮件发送',
    contactFormSuccess: '已为您准备好发送至 contacto@bastelar.com 的邮件内容。',
    contactFormError: '请填写姓名、有效邮箱以及至少 10 个字符的留言。',
    contactCopyEmailBtn: '复制邮箱',
    contactEmailCopied: '已复制 contacto@bastelar.com',

    cmpTitle: '隐私与 Cookie 偏好设置 (GDPR)',
    cmpBody:
      'PokerCue 使用必要的本地存储保存您的训练进度，并使用 Google AdSense Cookie 展示广告。您可以全部接受、拒绝非必要项或自定义设置。',
    cmpAcceptAll: '全部接受',
    cmpRejectNonEssential: '仅保留必要项',
    cmpConfigure: '自定义设置',
    cmpSavePreferences: '保存偏好',
    cmpNecessaryLabel: '严格必要存储',
    cmpNecessaryDesc: '用于本地保存统计数据、语言及同意状态。',
    cmpAdvertisingLabel: '广告与个性化 (Google AdSense)',
    cmpAdvertisingDesc: '允许 Google 及其合作伙伴使用 Cookie（含 DoubleClick）投放和衡量广告。',
    cmpPrivacyLinkText: '隐私政策',
    cmpCookiesLinkText: 'Cookie 政策',
  },

  ja: {
    navAbout: '運営者情報',
    footerPrivacy: 'プライバシーポリシー',
    footerCookies: 'Cookieポリシー',
    footerLegal: '法的表記',
    footerContact: 'お問い合わせ',
    footerAbout: '運営者情報',
    footerCookieSettings: 'Cookie設定',
    backToTool: 'ツールに戻る',

    editorialOverviewHeading: 'PokerCueが正確なテーブル確率とマルチウェイ勝率を算出する仕組み',
    editorialOverviewP1:
      'PokerCueは外部サーバーやリアルマネーの賭けを一切使わず、ブラウザ内で完結する教育向けポーカー確率トレーナー兼決定論的シミュレーターです。',
    editorialOverviewP2:
      '1対1専用の早見表とは異なり、2〜9人の参加人数、既知のデッドカードや交換カード、ポットオッズを同時に組み合わせて精密な確率感覚を養えます。',
    workedExampleHeading: '計算例：3人参加ポットでのナッツフラッシュドロー',
    workedExampleBody:
      'フロップ T♥ 7♥ 2♣ で A♥ K♥ を持ち、100のポットに対して35のベットに直面した場面を例にとります：',
    workedExampleBullets: [
      '正確なアウツ：残り47枚のうちハート9枚により、リバーまでの完成確率は厳密に34.97%（4の法則では36.0%）。',
      '必要勝率（ポットオッズ）：合計135のポットに35をコールする場合、35 / 135 = 25.93% が損益分岐点です。',
      '勝率と判断：2枚のライブオーバーカードを含む合計エクイティは約44%〜48%となり、明確な +EV コールになります。',
    ],

    aboutTitle: 'PokerCue & Bastelar について',
    aboutLead: 'スペインを拠点とする独立系教育数学ソフトウェア・Web開発プロジェクト。',
    aboutParagraphs: [
      'Bastelar（bastelar.com）はスペイン・マドリードを拠点に、確率論や組合せ論をブラウザ上で直感的に学べる高速なWebツールを開発しています。',
      'PokerCueは純粋な教育・分析目的のツールであり、賭博・入金・リアルマネー取引は一切提供していません。',
      'すべての計算ロジックは正確な組合せ論（残り47/46枚）で検証され、10言語で継続的にメンテナンスされています。',
    ],
    aboutPrinciplesTitle: '編集・開発方針',
    aboutPrinciples: [
      'TypeScriptによる100%決定論的なクライアント計算。',
      'リアルマネー賭博を含まない純粋な教育用途。',
      '暗算の近似値と厳密な数学値の両方を透明に表示。',
    ],

    privacyTitle: 'プライバシーポリシー',
    privacyUpdated: '最終更新日：2026年12月',
    privacySections: [
      {
        heading: '1. データ管理者とローカル保存',
        paragraphs: [
          'PokerCue（https://pokercue.bastelar.com、運営：Bastelar / bastelar.com、スペイン・マドリード）は学習記録をブラウザの localStorage にのみ保存します。連絡先：contacto@bastelar.com。',
        ],
      },
      {
        heading: '2. Google AdSense および第三者広告Cookieについて',
        paragraphs: [
          '当サイトは広告配信のために Google AdSense を利用しています。Google を含む第三者配信事業者は、ユーザーの当サイトや他のウェブサイトへの過去のアクセス情報に基づいて広告を配信するため、Cookie（DoubleClick Cookie など）を使用します。',
          'Google が広告 Cookie を使用することにより、当サイト（bastelar.com / pokercue.bastelar.com）や他のサイトへのアクセス情報に基づいた適切な広告をユーザーに表示できます。',
          'ユーザーは以下の Google 広告設定または aboutads.info からパーソナライズ広告をいつでも無効にできます。',
        ],
      },
      {
        heading: '3. アフィリエイトリンク（Amazonスペイン）',
        paragraphs: ['学習教材の推奨リンクは Amazon.es（tag=bastelar-21）へ接続されます。'],
      },
      {
        heading: '4. GDPRに基づく権利',
        paragraphs: ['データの開示・訂正・削除および同意の撤回は contacto@bastelar.com またはCookie設定から行えます。'],
      },
    ],
    privacyAdSenseOptOutLabel: 'Google広告設定（adssettings.google.com）でパーソナライズ広告を無効化',
    privacyAboutAdsLabel: 'aboutads.info で第三者配信Cookieを管理',

    cookiesTitle: 'Cookieポリシー',
    cookiesUpdated: '最終更新日：2026年12月',
    cookiesIntro:
      'PokerCueは学習状態保存のための必須ローカルストレージと、EU/EEAでの同意に基づくGoogle AdSense広告Cookieを使用します。',
    cookiesTableHeaders: ['名称 / 提供元', '区分', '利用目的', '保存期間'],
    cookiesRows: [
      ['pokercue_state_v1 (Bastelar)', '必須', '統計・メモ・保存ハンドをローカル保存。', '永続（ローカル）'],
      ['pokercue_lang (Bastelar)', '必須', '選択した表示言語を保持。', '永続（ローカル）'],
      ['pokercue_consent_v1 (Bastelar)', '必須', 'GDPR同意設定と日時を保存。', '12か月'],
      ['IDE / __gads / __gpi (Google AdSense / DoubleClick)', '広告', '同意時の広告配信および最適化。', '最大13か月'],
      ['Amazon.es (tag=bastelar-21)', 'アフィリエイト', 'Amazon.esリンククリック時の成果計測。', '24時間'],
    ],
    cookiesManageTitle: 'Cookie設定の管理',
    cookiesManageBody: '非必須の広告Cookieへの同意はいつでも変更・撤回できます。',
    cookiesManageBtn: 'Cookie設定を開く',

    legalTitle: '法的表記（サイト運営者情報）',
    legalUpdated: '最終更新日：2026年12月',
    legalIdentityTitle: '運営者情報（LSSI-CE）',
    legalIdentityItems: [
      {label: '運営者', value: 'Bastelar — Proyecto Editorial y Herramientas Web (bastelar.com)'},
      {label: '所在地', value: 'スペイン・マドリード'},
      {label: '連絡先メール', value: 'contacto@bastelar.com'},
      {label: 'サブドメイン', value: 'https://pokercue.bastelar.com'},
      {label: '事業内容', value: '教育向け確率計算ツール（賭博サービスではありません）'},
    ],
    legalSections: [
      {heading: '1. 教育目的', body: '当サイトではリアルマネーの賭けや金銭取引は一切行われません。'},
      {heading: '2. 知的財産権', body: 'コード、SVGグラフ、解説記事の著作権は Bastelar (bastelar.com) に帰属します。'},
      {heading: '3. 準拠法', body: 'スペイン法（LSSI-CE）およびEU規則に準拠します。'},
    ],

    contactTitle: 'Bastelar & PokerCue お問い合わせ',
    contactIntro: '技術サポート、機能提案、GDPRに関するお問い合わせはフォームまたは contacto@bastelar.com までご連絡ください。',
    contactReasonsTitle: 'お問い合わせ内容の例',
    contactReasons: ['技術的な不具合や表示の報告。', '確率ドリルや解説ガイドへのご提案。', 'プライバシー（GDPR）・法的事項のご相談。'],
    contactDirectEmailLabel: '直接のメールアドレス',
    contactFormName: 'お名前',
    contactFormEmail: 'メールアドレス',
    contactFormTopic: '件名カテゴリ',
    contactTopics: ['技術サポート', 'ご提案・数学フィードバック', 'プライバシー・GDPR', '法的事項'],
    contactFormMessage: 'メッセージ',
    contactFormSubmit: 'メールで送信する',
    contactFormSuccess: 'contacto@bastelar.com 宛てのメール作成画面が準備されました。',
    contactFormError: 'お名前、有効なメールアドレス、10文字以上のメッセージを入力してください。',
    contactCopyEmailBtn: 'アドレスをコピー',
    contactEmailCopied: 'contacto@bastelar.com をコピーしました',

    cmpTitle: 'プライバシーとCookie設定（GDPR）',
    cmpBody:
      'PokerCueは進捗保存のための必須ストレージと、広告配信用のGoogle AdSense Cookieを使用します。すべて許可、必須のみ、または詳細設定を選択できます。',
    cmpAcceptAll: 'すべて許可',
    cmpRejectNonEssential: '必須のみ許可',
    cmpConfigure: '詳細設定',
    cmpSavePreferences: '設定を保存',
    cmpNecessaryLabel: '必須ストレージ',
    cmpNecessaryDesc: 'ローカル統計、言語設定、同意状態の保存に必要です。',
    cmpAdvertisingLabel: '広告配信（Google AdSense）',
    cmpAdvertisingDesc: 'Googleおよびパートナーによる広告配信用Cookie（DoubleClick含む）の利用を許可します。',
    cmpPrivacyLinkText: 'プライバシーポリシー',
    cmpCookiesLinkText: 'Cookieポリシー',
  },
};
