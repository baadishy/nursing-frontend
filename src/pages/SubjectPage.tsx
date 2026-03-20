import { ChevronRight, BookOpen } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { LessonCard } from "@/app/components/LessonCard";
import { useNavigate, useParams } from "react-router";
import {
  fetchLessonsBySubject,
  fetchSubjects,
  Lesson,
  Subject,
} from "@/services/api";
import { LanguageSwitch } from "@/app/components/LanguageSwitch";
import { useLanguage } from "@/contexts/LanguageContext";

export function SubjectPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { lang, dir } = useLanguage();
  const t = useCallback((ar: string, en: string) => (lang === "ar" ? ar : en), [lang]);

  const chooseLangText = useCallback(
    (text?: string, textAr?: string) => {
      if (lang === "ar") return textAr || text || "";
      return text || textAr || "";
    },
    [lang],
  );

  const [subject, setSubject] = useState<Subject | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      navigate("/home");
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const [subjectsRes, lessonsRes] = await Promise.all([
          fetchSubjects(),
          fetchLessonsBySubject(id),
        ]);

        const found = subjectsRes.data.find((s) => s._id === id) || null;
        setSubject(found);
        setLessons(lessonsRes.data);
      } catch (err: any) {
        const message =
          err?.response?.data?.message ||
          t("فشل جلب دروس الموضوع.", "Failed to load lessons.");
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, lang]);

  const cards = useMemo(() => lessons, [lessons]);

  return (
    <div className="min-h-screen bg-gray-50" dir={dir}>
      <LanguageSwitch />
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
            <div className="text-right">
              <h1 className="font-bold text-gray-900 text-xl mb-1">
                {chooseLangText(subject?.name, subject?.nameAr) ||
                  t("الموضوع", "Subject")}
              </h1>
              <p className="text-sm text-gray-500">
                {loading
                  ? t("جاري التحميل...", "Loading...")
                  : t("الدروس المتاحة", "Available lessons")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        {cards.length === 0 && !loading && !error && (
          <p className="text-gray-600">
            {t("لا يوجد دروس لهذا الموضوع حتى الآن.", "No lessons yet.")}
          </p>
        )}

        <div className="space-y-4">
          {cards.map((lesson, index) => (
            <LessonCard
              key={lesson._id}
              lessonNumber={index + 1}
              title={chooseLangText(lesson.title, lesson.titleAr)}
              objectives={lesson.parts?.length || 0}
              customSubtitle={
                chooseLangText(lesson.importance || "", lesson.importanceAr || "") ||
                undefined
              }
              onClick={() => navigate(`/lessons/${lesson._id}`)}
            />
          ))}

          {/* Chapter Summary Card - Special */}
          {cards.length > 0 && (
            <LessonCard
              lessonNumber={0}
              title={t("ملخص", "Summary")}
              objectives={0}
              customSubtitle={t("مراجعة شاملة للدروس", "Comprehensive review")}
              isSpecial={true}
              specialIcon={<BookOpen className="w-7 h-7" />}
              specialColor="#14B8A6"
            />
          )}
        </div>
      </div>

      {/* Install App Button - Fixed Bottom Right */}
      <button className="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg hover:bg-slate-900 transition-all hover:shadow-xl">
        Install app
      </button>
    </div>
  );
}
