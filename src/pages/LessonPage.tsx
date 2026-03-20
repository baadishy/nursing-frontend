import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  ChevronRight,
  Info,
  Lightbulb,
  Target,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { CollapsibleSection } from "@/app/components/CollapsibleSection";
import { fetchLesson, fetchSubjects, Lesson } from "@/services/api";
import { useLanguage } from "../contexts/LanguageContext";

export function LessonPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { dir, lang } = useLanguage();
  const t = useCallback((ar: string, en: string) => (lang === "ar" ? ar : en), [lang]);

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [subjectName, setSubjectName] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasArabic = useCallback(
    (text?: string) => /[\u0600-\u06FF]/.test(text || ""),
    [],
  );

  const chooseLangText = useCallback(
    (text?: string, textAr?: string) => {
      if (lang === "ar") return textAr || text || "";
      return text || textAr || "";
    },
    [lang],
  );

  const filteredParts = useMemo(() => {
    if (!lesson?.parts) return [];
    const keepArabic = lang === "ar";
    const filtered = lesson.parts.filter((part) => {
      const hasArField = Boolean(part.titleAr || part.textAr);
      const hasEnOnly = !hasArabic(part.title) && !hasArabic(part.text);
      if (keepArabic) return hasArField || hasArabic(part.title) || hasArabic(part.text);
      return hasEnOnly || Boolean(part.title) || Boolean(part.text);
    });
    return filtered.length ? filtered : lesson.parts;
  }, [lesson?.parts, lang, hasArabic]);

  useEffect(() => {
    if (!id) {
      navigate("/home");
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const { data } = await fetchLesson(id);
        setLesson(data);

        // Fetch subject name for header context.
        try {
          const subjectsRes = await fetchSubjects();
          const subjectMatch = subjectsRes.data.find(
            (s) => s._id === data.subjectId,
          );
          setSubjectName(chooseLangText(subjectMatch?.name, subjectMatch?.nameAr));
        } catch {
          setSubjectName("");
        }
      } catch (err: any) {
        const message =
          err?.response?.data?.message ||
          t("فشل في جلب تفاصيل الدرس.", "Failed to fetch lesson details.");
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, lang]);

  return (
    <div className="min-h-screen bg-gray-50" dir={dir}>
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
            <div className="text-right flex-1 mr-3">
              <h1 className="text-xl font-bold text-gray-900">
                {chooseLangText(lesson?.title, lesson?.titleAr) ||
                  t("عنوان الدرس غير متوفر", "Lesson title unavailable")}
              </h1>
              {subjectName && (
                <p className="text-sm text-gray-500 mt-1">
                  {subjectName}
                </p>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        {/* Main Content - Collapsible Sections */}
        <div className="space-y-4 mb-24">
          {loading && (
            <p className="text-gray-600">
              {t("جاري تحميل محتوى الدرس...", "Loading lesson content...")}
            </p>
          )}

          {!loading && filteredParts.length === 0 && (
            <p className="text-gray-600">
              {t("لا يوجد محتوى لهذا الدرس بعد.", "No content for this lesson yet.")}
            </p>
          )}

          {filteredParts.map((part, index) => (
            <CollapsibleSection
              key={part._id}
              title={chooseLangText(part.title, part.titleAr)}
              icon={<BookOpen className="w-6 h-6 text-purple-600" />}
              iconBgColor="bg-purple-100"
              defaultOpen={index === 0}
            >
              <div className="space-y-3 text-gray-700 leading-relaxed">
                {chooseLangText(part.text || "", part.textAr || "")
                  .split(/\n+/)
                  .map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                {part.videos && part.videos.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-semibold text-gray-800">
                      {t("الفيديوهات:", "Videos:")}
                    </p>
                    {part.videos.map((url) => (
                      <a
                        key={url}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-purple-600 hover:underline break-words"
                      >
                        {url}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </CollapsibleSection>
          ))}

          {lesson && (
            <CollapsibleSection
              title={t("أهداف التعلم", "Learning Objectives")}
              icon={<Target className="w-6 h-6 text-purple-600" />}
              iconBgColor="bg-purple-100"
              defaultOpen={false}
              backgroundColor="bg-purple-50"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">
                    {t(
                      "فهم المفاهيم الرئيسية لموضوع الدرس وتطبيقها عملياً.",
                      "Understand and apply the main concepts of the lesson.",
                    )}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">
                    {t(
                      "مراجعة المفاهيم الأساسية قبل إجراء الاختبار الذاتي.",
                      "Review key concepts before the self-assessment.",
                    )}
                  </p>
                </div>
              </div>
            </CollapsibleSection>
          )}

          {!loading && !error && lesson && (
            <CollapsibleSection
              title={t("نصائح الدرس", "Lesson Tips")}
              icon={<Lightbulb className="w-6 h-6 text-cyan-600" />}
              iconBgColor="bg-cyan-100"
              defaultOpen={false}
            >
              <p className="text-gray-700">
                {t(
                  "تابع التفاصيل مرة أخرى قبل إجراء الاختبار الذاتي لتثبيت المعلومات.",
                  "Review details again before the quiz to solidify knowledge.",
                )}
              </p>
            </CollapsibleSection>
          )}
        </div>

        {/* Bottom Navigation - Fixed */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            {/* Install App Button */}
            <button className="bg-slate-800 text-white px-6 py-2.5 rounded-lg hover:bg-slate-900 transition-colors text-sm font-medium whitespace-nowrap">
              {t("تثبيت التطبيق", "Install App")}
            </button>

            {/* Self Test Link */}
            <button
              onClick={() => navigate(`/quiz/${id}`)}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <Info className="w-5 h-5" />
              <span className="text-sm font-medium">
                {t("ابدأ الاختبار الذاتي", "Start Self-Test")}
              </span>
            </button>

            {/* Next Lesson Button */}
            <button
              className="flex-1 bg-purple-600 text-white py-3 px-6 rounded-xl hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 font-semibold"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="w-5 h-5" />
              <span>
                {t("العودة إلى قائمة الدروس", "Back to Lessons")}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
