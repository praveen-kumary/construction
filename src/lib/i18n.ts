export const SUPPORTED_LANGUAGES = ['en', 'es', 'ar', 'hi', 'zh', 'fr', 'pt'];

// Fallback baseline dictionary for English
// In production, an SSG pre-build script fetches these from a localized CMS or Claude Batch API
export const DICTIONARY: Record<string, Record<string, string>> = {
  en: {
    hero_title: "Calculate Everything. Instantly.",
    hero_sub: "Describe your project in plain English, and our AI Brain will generate a complete material estimate.",
    ai_btn: "Decompose Project →",
    nav_home: "Home",
    nav_calc: "Calculators",
    nav_rates: "Live Rates"
  },
  es: {
    hero_title: "Calcula Todo. Al Instante.",
    hero_sub: "Describe tu proyecto en español y nuestra IA generará una estimación completa de materiales.",
    ai_btn: "Descomponer Proyecto →",
    nav_home: "Inicio",
    nav_calc: "Calculadoras",
    nav_rates: "Precios en Vivo"
  },
  ar: {
    hero_title: "احسب كل شيء. على الفور.",
    hero_sub: "صف مشروعك بلغتك، وسيقوم نظام الذكاء الاصطناعي الخاص بنا بإنشاء تقدير كامل للمواد.",
    ai_btn: "تحليل المشروع ←",
    nav_home: "الرئيسية",
    nav_calc: "الحاسبات",
    nav_rates: "الأسعار المباشرة"
  },
  hi: {
    hero_title: "सब कुछ कैलकुलेट करें। तुरंत।",
    hero_sub: "अपने प्रोजेक्ट का वर्णन करें, और हमारा एआई (AI) एक पूर्ण सामग्री अनुमान उत्पन्न करेगा।",
    ai_btn: "प्रोजेक्ट विघटित करें →",
    nav_home: "होम",
    nav_calc: "कैलकुलेटर",
    nav_rates: "लाइव रेट्स"
  }
};

export function useTranslation(lang: string = 'en') {
  const t = (key: string) => {
    return DICTIONARY[lang]?.[key] || DICTIONARY['en'][key] || key;
  };
  return { t, lang };
}
