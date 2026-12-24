import { VacancyRecord } from '../types/vacancy';

interface DiscoverImageInfo {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export function getDiscoverImage(vacancy: VacancyRecord): DiscoverImageInfo {
  if (vacancy.id === 'yuva-sambal-yojana-2026') {
    return {
      src: '/images/discover/yojana-yuva-sambal.jpg',
      alt: 'मुख्यमंत्री युवा संबल योजना 2026 — राजस्थान के स्नातक युवा पुस्तकालय में पढ़ाई करते हुए',
      caption: 'मुख्यमंत्री युवा संबल योजना 2026 — पात्रता, मासिक भत्ता एवं ऑनलाइन आवेदन गाइड',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'lado-protsahan-yojana-2026') {
    return {
      src: '/images/discover/lado-protsahan.jpg',
      alt: 'राजस्थान लाडो प्रोत्साहन योजना 2026 — बालिका शिक्षा एवं ₹1 लाख बचत बॉन्ड योजना',
      caption: 'राजस्थान लाडो प्रोत्साहन योजना 2026 — 7 किश्तों में ₹1,00,000 सहायता का पूरा विवरण',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'kalibai-scooty-yojana-2026') {
    return {
      src: '/images/discover/kalibai-scooty.jpg',
      alt: 'कालीबाई भील मेधावी छात्रा स्कूटी योजना 2026 — कॉलेज छात्राओं के लिए मुफ्त स्कूटी योजना',
      caption: 'कालीबाई भील मेधावी छात्रा स्कूटी योजना 2026 — मेरिट कटऑफ एवं ऑनलाइन आवेदन प्रक्रिया',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'palanhar-yojana-2026') {
    return {
      src: '/images/discover/yojana-palanhar.jpg',
      alt: 'राजस्थान पालनहार योजना 2026 — स्कूल में पढ़ाई करते राजस्थान के छात्र-छात्राएँ',
      caption: 'राजस्थान पालनहार योजना 2026 — बच्चों की शिक्षा और पालन-पोषण हेतु मासिक आर्थिक सहायता',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rajasthan-uttar-matric-scholarship-2026') {
    return {
      src: '/images/discover/uttar-matric-scholarship.jpg',
      alt: 'राजस्थान उत्तर मैट्रिक छात्रवृत्ति 2026-27 — विश्वविद्यालय परिसर में छात्र-छात्राएँ',
      caption: 'राजस्थान उत्तर मैट्रिक छात्रवृत्ति 2026-27 (SJED) — पात्रता, दस्तावेज़ एवं SSO आवेदन',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'cm-higher-education-scholarship-2026') {
    return {
      src: '/images/discover/cm-higher-education.jpg',
      alt: 'मुख्यमंत्री उच्च शिक्षा छात्रवृत्ति योजना 2026-27 — कॉलेज पुस्तकालय में पढ़ाई करते छात्र',
      caption: 'मुख्यमंत्री उच्च शिक्षा छात्रवृत्ति 2026-27 — ₹5,000 से ₹10,000 वार्षिक सहायता गाइड',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'nmms-scholarship-2026') {
    return {
      src: '/images/discover/nmms-school-scholarship.jpg',
      alt: 'NMMS राष्ट्रीय छात्रवृत्ति 2026-27 — सरकारी स्कूल कक्षा में पढ़ाई करते मेधावी विद्यार्थी',
      caption: 'NMMS छात्रवृत्ति 2026-27 — कक्षा 9 से 12 तक ₹12,000 वार्षिक सहायता विवरण',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'devnarayan-chhatra-scooty-scholarship-2026') {
    return {
      src: '/images/discover/devnarayan-scooty-scheme.jpg',
      alt: 'देवनारायण छात्रा स्कूटी एवं छात्रवृत्ति योजना 2026 — कॉलेज छात्राएँ नई स्कूटी के साथ',
      caption: 'देवनारायण छात्रा स्कूटी एवं प्रोत्साहन राशि योजना 2026 — पात्रता एवं ऑनलाइन आवेदन गाइड',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rajasthan-gramin-samasya-samadhan-shivir-2026') {
    return {
      src: '/images/discover/gramin-samasya-shivir.jpg',
      alt: 'राजस्थान ग्रामीण समस्या समाधान शिविर 2026 — गांव में अधिकारियों के साथ जनसुनवाई शिविर',
      caption: 'ग्रामीण समस्या समाधान शिविर 2026 — तिथियाँ, विभाग एवं मौके पर निस्तारण विवरण',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rajasthan-social-security-pension-hike-2027') {
    return {
      src: '/images/discover/rajasthan-pension-hike.jpg',
      alt: 'राजस्थान सामाजिक सुरक्षा पेंशन बढ़ोतरी 2027 — बैंक पासबुक के साथ प्रसन्न वरिष्ठ दंपत्ति',
      caption: 'राजस्थान सामाजिक सुरक्षा पेंशन 2027 — बढ़ी हुई राशि एवं वार्षिक सत्यापन जानकारी',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'railway-group-d-35600-posts-2026') {
    return {
      src: '/images/discover/railway-group-d-2026.jpg',
      alt: 'रेलवे ग्रुप-D भर्ती 2026 — 35,600 पदों को मंजूरी, राजस्थान से गुजरती भारतीय रेलवे ट्रेन',
      caption: 'रेलवे ग्रुप-D (लेवल-1) भर्ती 2026 — 15 श्रेणियों में कुल 35,600 पद, NWR में 1,354 पद स्वीकृत',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'vmou-kota-admission-january-2027') {
    return {
      src: '/images/discover/uttar-matric-scholarship.jpg',
      alt: 'VMOU कोटा एडमिशन 2027 — विश्वविद्यालय परिसर में अध्ययनरत छात्र-छात्राएँ',
      caption: 'VMOU कोटा जनवरी 2027 एडमिशन — फ्रेश व प्रमोट फॉर्म, ABC व DEB ID नियम एवं आधिकारिक लिंक',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rajasthan-school-winter-vacation-2026') {
    return {
      src: '/images/discover/nmms-school-scholarship.jpg',
      alt: 'राजस्थान स्कूलों में 31 दिसंबर से शीतकालीन अवकाश 2026-27 — 11 दिन बंद रहेंगे स्कूल',
      caption: 'राजस्थान स्कूल शीतकालीन अवकाश 2026-27 — 31 दिसंबर से 10 जनवरी तक 11 दिन की छुट्टियां',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rajasthan-teacher-eligibility-test-august-2028-update-2026') {
    return {
      src: '/images/discover/news-rajasthan-bharti.jpg',
      alt: 'राजस्थान शिक्षक पात्रता परीक्षा अपडेट — अगस्त 2010 से पहले नियुक्त शिक्षकों को अगस्त 2028 तक पास करनी होगी REET/TET',
      caption: 'प्रारंभिक शिक्षा निदेशालय बीकानेर आदेश — अगस्त 2028 तक REET/TET अनिवार्य, 4 सदस्यीय समिति गठित',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rpsc-eo-ro-bharti-2026-update') {
    return {
      src: '/images/discover/rajasthan-jobs.jpg',
      alt: 'RPSC EO-RO भर्ती 2026 अपडेट — राजस्थान लोक सेवा आयोग भर्ती समाचार',
      caption: 'RPSC EO-RO भर्ती 2026 — 76 पदों को मंजूरी, योग्यता एवं परीक्षा पैटर्न',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rssb-cet-graduate-2026-exam-guidelines-news') {
    return {
      src: '/images/discover/news-rssb-calendar.jpg',
      alt: 'RSSB CET स्नातक 2026 परीक्षा दिशानिर्देश — राजस्थान कर्मचारी चयन बोर्ड परीक्षा कैलेंडर',
      caption: 'RSSB CET स्नातक 2026 — परीक्षा केंद्र नियम, ड्रेस कोड एवं महत्वपूर्ण निर्देश',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rpsc-ras-pre-result-scorecard-2026') {
    return {
      src: '/images/discover/exam-result.jpg',
      alt: 'RPSC RAS प्रीलिम्स रिजल्ट और स्कोरकार्ड 2026 — परिणाम देखते राजस्थान के अभ्यर्थी',
      caption: 'RPSC RAS परीक्षा रिजल्ट व स्कोरकार्ड 2026 — रोल नंबर से अंक जांचने का सीधा लिंक व प्रक्रिया',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rajasthan-diggi-pipeline-subsidy-yojana-2026') {
    return {
      src: '/images/discover/rajasthan-diggi-subsidy.jpg',
      alt: 'राजस्थान खेत डिग्गी व सिंचाई पाइपलाइन अनुदान योजना 2026 — खेत में जल संचयन डिग्गी व फव्वारा सिंचाई पाइपलाइन',
      caption: 'राजस्थान डिग्गी एवं पाइपलाइन अनुदान योजना 2026 — डिग्गी पर ₹3.40 लाख तक व सिंचाई पाइपलाइन पर सब्सिडी विवरण',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'rajasthan-iti-6-month-admission-2027') {
    return {
      src: '/images/discover/rajasthan-iti-admission-2027.jpg',
      alt: 'राजस्थान आईटीआई 6 माह कोर्स एडमिशन 2027 — औद्योगिक प्रशिक्षण संस्थान वर्कशॉप में प्रैक्टिकल सीखते विद्यार्थी',
      caption: 'राजस्थान ITI 6 माह पाठ्यक्रम (Batch-II) एडमिशन 2027 — 8वीं, 10वीं व 12वीं पास अभ्यर्थियों के लिए मेरिट आधारित सीधा प्रवेश',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.id === 'pm-surya-ghar-muft-bijli-yojana-rajasthan-2027') {
    return {
      src: '/images/discover/pm-surya-ghar-rajasthan-2027.jpg',
      alt: 'पीएम सूर्यघर मुफ्त बिजली योजना राजस्थान 2027 — जयपुर में घर की छत पर लगे सोलर पैनल',
      caption: 'पीएम सूर्यघर मुफ्त बिजली योजना 2027 — 4 जनवरी से आवेदन फिर शुरू, केंद्र से ₹78,000 व राजस्थान सरकार से ₹17,000 अतिरिक्त सब्सिडी',
      width: 768,
      height: 432,
    };
  }

  if (vacancy.category === 'scholarship') {
    return {
      src: '/images/discover/uttar-matric-scholarship.jpg',
      alt: `${vacancy.shortTitle} — छात्रवृत्ति पात्रता, राशि एवं ऑनलाइन आवेदन जानकारी`,
      caption: `${vacancy.shortTitle} — आधिकारिक छात्रवृत्ति विवरण एवं महत्वपूर्ण लिंक`,
      width: 768,
      height: 432,
    };
  }

  if (vacancy.category === 'news') {
    return {
      src: '/images/discover/news-rajasthan-bharti.jpg',
      alt: `${vacancy.shortTitle} — राजस्थान भर्ती एवं शिक्षा समाचार अपडेट`,
      caption: `${vacancy.shortTitle} — राजस्थान वैकेंसी ताज़ा समाचार विश्लेषण`,
      width: 768,
      height: 432,
    };
  }

  if (
    vacancy.category === 'result' ||
    vacancy.category === 'admit-card' ||
    vacancy.category === 'answer-key' ||
    vacancy.category === 'admission'
  ) {
    return {
      src: '/images/discover/exam-result.jpg',
      alt: `${vacancy.shortTitle} — Rajasthan aspirants checking official exam notification and updates`,
      caption: `${vacancy.shortTitle} — Official Dates, Verification & Important Links`,
      width: 768,
      height: 432,
    };
  }

  return {
    src: '/images/discover/rajasthan-jobs.jpg',
    alt: `${vacancy.shortTitle} — Rajasthan Government recruitment department notification`,
    caption: `${vacancy.shortTitle} — Official Recruitment Notification & Online Application`,
    width: 768,
    height: 432,
  };
}
