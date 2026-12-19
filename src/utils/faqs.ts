import { VacancyFaqItem, VacancyRecord } from '../types/vacancy';

function formatFeesSummary(vacancy: VacancyRecord): string {
  const fees = vacancy.applicationFee ?? [];
  if (fees.length === 0) return 'No application fee is required.';
  return fees.map((f) => `${f.category}: ${f.amount}`).join('; ');
}

function formatImportantDatesSummary(vacancy: VacancyRecord): string {
  if (vacancy.importantDates.length === 0) {
    return vacancy.lastDate;
  }
  return vacancy.importantDates.map((d) => `${d.label}: ${d.value}`).join(', ');
}

export function getVacancyFaqs(vacancy: VacancyRecord): VacancyFaqItem[] {
  if (vacancy.faqs && vacancy.faqs.length > 0) {
    return vacancy.faqs;
  }

  if (vacancy.category === 'yojana' || vacancy.category === 'scholarship') {
    return [
      {
        question: `${vacancy.shortTitle} का लाभ कैसे मिलेगा?`,
        answer:
          'पात्र आवेदक ऊपर दिए गए आधिकारिक पोर्टल लिंक और चरणबद्ध प्रक्रिया के माध्यम से ऑनलाइन आवेदन कर सकते हैं।',
      },
    ];
  }

  if (vacancy.category === 'news') {
    return [
      {
        question: `${vacancy.shortTitle} से जुड़ी आधिकारिक जानकारी कहां देखें?`,
        answer:
          'अभ्यर्थी ऊपर दिए गए आधिकारिक विभागीय पोर्टल लिंक पर जाकर ताज़ा प्रेस नोट एवं सूचना PDF देख सकते हैं।',
      },
    ];
  }

  const isResult = vacancy.category === 'result';
  const datesSummary = formatImportantDatesSummary(vacancy);

  const faqs: VacancyFaqItem[] = [
    {
      question: isResult
        ? `When was the ${vacancy.shortTitle} declared?`
        : `What are the important dates and last date for ${vacancy.shortTitle}?`,
      answer: isResult
        ? `The ${vacancy.shortTitle} update details are: ${datesSummary} (Status: ${vacancy.lastDate}).`
        : `For ${vacancy.shortTitle}, the key schedule is: ${datesSummary}.`,
    },
  ];

  if (!isResult) {
    const ageText =
      vacancy.ageLimit && !/^n\/?a$/i.test(vacancy.ageLimit.relaxationNote.trim())
        ? ` Age limit is ${vacancy.ageLimit.min} to ${vacancy.ageLimit.max} years as on ${vacancy.ageLimit.asOn} (${vacancy.ageLimit.relaxationNote}).`
        : '';

    faqs.push({
      question: `What is the educational qualification and age limit for ${vacancy.shortTitle}?`,
      answer: `Minimum required qualification is ${vacancy.qualification}.${ageText} Check the post-wise Vacancy Details table above for full details.`,
    });

    if (vacancy.applicationFee && vacancy.applicationFee.length > 0) {
      faqs.push({
        question: `What is the application fee for ${vacancy.shortTitle}?`,
        answer: `Application fee details: ${formatFeesSummary(vacancy)}.${vacancy.feeNote ? ` ${vacancy.feeNote}` : ''}`,
      });
    }
  }

  faqs.push({
    question: isResult
      ? `How can I check and download ${vacancy.shortTitle}?`
      : `How can I apply online for ${vacancy.shortTitle}?`,
    answer:
      vacancy.howToApply.length > 0
        ? vacancy.howToApply.join(' ')
        : `Use the official links provided in the Some Useful Important Links table above on RajasthanVacancy.Online.`,
  });

  return faqs;
}
