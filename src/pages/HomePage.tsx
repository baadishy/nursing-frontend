import {
  BookOpen,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Search,
  Wrench,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SectionCard } from "@/app/components/SectionCard";
import logo from "@/assets/49f4d4ec0481ed76cd81e909746833a5bcbe45b4.png";
import { useNavigate } from "react-router";
import { fetchSections, Section } from "@/services/api";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitch } from "@/app/components/LanguageSwitch";

const palette = [
  "bg-[#8b5cf6]",
  "bg-[#2196f3]",
  "bg-[#14b8a6]",
  "bg-[#ff9800]",
  "bg-[#ec4899]",
  "bg-[#ef4444]",
  "bg-[#64748b]",
];

const icons = [BookOpen, GraduationCap, HeartPulse, Wrench, Lightbulb];

export function HomePage() {
  const navigate = useNavigate();
  const { lang, dir } = useLanguage();
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  const [sections, setSections] = useState<Section[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchSections();
        setSections(data);
      } catch (err: any) {
        const message =
          err?.response?.data?.message ||
          t("تعذر جلب الأقسام من الخادم.", "Failed to load sections.");
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [lang]);

  const filteredSections = useMemo(() => {
    if (!query.trim()) return sections;
    return sections.filter((section) => {
      const displayName =
        lang === "ar"
          ? section.nameAr || section.name
          : section.name || section.nameAr || "";
      return (
        displayName.toLowerCase().includes(query.trim().toLowerCase()) ||
        section.grade.toLowerCase().includes(query.trim().toLowerCase())
      );
    });
  }, [query, sections, lang]);

  return (
    <div className="min-h-screen bg-gray-50" dir={dir}>
      <LanguageSwitch />
      {/* Install App Button */}
      <button className="fixed bottom-6 left-6 bg-[#2c5f7c] text-white px-6 py-3 rounded-full shadow-lg hover:bg-[#234a61] transition-colors z-50">
        Install app
      </button>

      {/* Header */}
      <header className="bg-gradient-to-b from-purple-100 to-transparent py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <img
            src={logo}
            alt="College Logo"
            className="w-40 h-40 mx-auto mb-4"
          />

          <h1 className="text-3xl font-bold text-gray-800">
            {t("دليل طلاب التمريض", "Nursing students guide")}
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 pb-24">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder={t("ابحث في الأقسام...", "Search sections...")}
              className="w-full bg-white rounded-full px-6 py-4 pr-12 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-purple-100 rounded-2xl p-6 mb-12 flex items-start gap-3">
          <Lightbulb className="w-6 h-6 text-[#8b5cf6] flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-[#8b5cf6] font-bold mb-1">
              {t("معلومة تمريضية", "Nursing tip")}
            </h3>

            <p className="text-gray-600 text-sm">
              {t(
                "استخدم الأقسام للعثور على المواضيع حسب المرحلة الدراسية.",
                "Use sections to find content for each grade.",
              )}
            </p>
          </div>
        </div>

        {/* Sections Grid */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              {t("الأقسام", "Sections")}
            </h2>
            {loading && (
              <span className="text-sm text-gray-500">
                {t("جاري التحميل...", "Loading...")}
              </span>
            )}
          </div>

          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          {!loading && filteredSections.length === 0 && !error && (
            <p className="text-gray-600">
              {t("لا يوجد أقسام متاحة.", "No sections available.")}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {filteredSections.map((section, index) => {
              const Icon = icons[index % icons.length];
              return (
                <SectionCard
                  key={section._id}
                  icon={<Icon className="w-7 h-7 text-white" />}
                  title={
                    lang === "ar"
                      ? section.nameAr || section.name
                      : section.name || section.nameAr
                  }
                  bgColor={palette[index % palette.length]}
                  badge={t(`الصف ${section.grade}`, `Grade ${section.grade}`)}
                  onClick={() => navigate(`/sections/${section._id}`)}
                />
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
