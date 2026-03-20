import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageSwitch({
  positionClass = "top-6 right-6",
}: {
  positionClass?: string;
}) {
  const { lang, setLang } = useLanguage();

  const base =
    "inline-flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-2 rounded-lg shadow-sm border border-gray-200 text-sm font-medium";

  const btn =
    "px-2 py-1 rounded-md text-xs font-semibold transition-colors border border-transparent";

  return (
    <div className={`fixed ${positionClass} z-50 ${base}`}>
      <button
        className={`${btn} ${
          lang === "ar"
            ? "bg-purple-600 text-white"
            : "text-gray-700 hover:bg-gray-100"
        }`}
        onClick={() => setLang("ar")}
        aria-pressed={lang === "ar"}
      >
        AR
      </button>
      <button
        className={`${btn} ${
          lang === "en"
            ? "bg-purple-600 text-white"
            : "text-gray-700 hover:bg-gray-100"
        }`}
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}
