import {
  Activity,
  BookOpen,
  ChevronRight,
  GraduationCap,
  MessageCircle,
  Target,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SubjectCard } from "@/app/components/SubjectCard";
import { useNavigate, useParams } from "react-router";
import {
  Category,
  fetchCategoriesBySection,
  fetchLessonsBySubject,
  fetchSections,
  fetchSubjectsByCategory,
  Subject,
} from "@/services/api";
import { LanguageSwitch } from "@/app/components/LanguageSwitch";
import { useLanguage } from "@/contexts/LanguageContext";

const colors = ["#8B5CF6", "#3B82F6", "#10B981", "#14B8A6", "#EF4444"];
const icons = [Activity, MessageCircle, Target, GraduationCap, BookOpen];

interface SubjectWithMeta extends Subject {
  categoryName: string;
  lessonsCount: number;
}

export function SectionPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { dir, lang } = useLanguage();
  const t = useCallback(
    (ar: string, en: string) => (lang === "ar" ? ar : en),
    [lang],
  );

  const [sectionName, setSectionName] = useState<string>(t("القسم", "Section"));
  const [sectionGrade, setSectionGrade] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<SubjectWithMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const chooseLangText = useCallback(
    (text?: string, textAr?: string) => {
      if (lang === "ar") return textAr || text || "";
      return text || textAr || "";
    },
    [lang]
  );

  useEffect(() => {
    if (!id) {
      navigate("/home");
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const [sectionsRes, categoriesRes] = await Promise.all([
          fetchSections(),
          fetchCategoriesBySection(id),
        ]);

        const matchedSection = sectionsRes.data.find((s) => s._id === id);
        setSectionName(
          chooseLangText(matchedSection?.name, matchedSection?.nameAr) ||
            t("القسم", "Section")
        );
        setSectionGrade(matchedSection?.grade ?? null);

        const categoriesData: Category[] = categoriesRes.data;

        const subjectPromises = await Promise.all(
          categoriesData.map(async (cat) => {
            const subjectRes = await fetchSubjectsByCategory(cat._id);
            return subjectRes.data.map((subject) => ({
              ...subject,
              categoryName: chooseLangText(cat.name, cat.nameAr),
            }));
          }),
        );

        const flatSubjects = subjectPromises.flat().map((subject) => ({
          ...subject,
          name: chooseLangText(subject.name, subject.nameAr),
          description: chooseLangText(
            subject.description || "",
            subject.descriptionAr || ""
          ),
        }));

        const withLessonCounts = await Promise.all(
          flatSubjects.map(async (subject) => {
            try {
              const lessons = await fetchLessonsBySubject(subject._id);
              return { ...subject, lessonsCount: lessons.data.length };
            } catch {
              return { ...subject, lessonsCount: 0 };
            }
          }),
        );

        setSubjects(withLessonCounts);
      } catch (err: any) {
        const message =
          err?.response?.data?.message ||
          t("فشل جلب تفاصيل القسم.", "Failed to load section details.");
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, lang]);

  const cards = useMemo(() => subjects, [subjects]);

  return (
    <div className="min-h-screen bg-gray-50" dir={dir}>
      <LanguageSwitch />
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/home")}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
            <div className="text-right">
              <h1 className="font-bold text-gray-900 text-xl mb-1">
                {sectionName}
              </h1>
              {sectionGrade && (
                <span className="inline-flex items-center text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
                  {t(`الصف ${sectionGrade}`, `Grade ${sectionGrade}`)}
                </span>
              )}
              <p className="text-sm text-gray-500">
                {loading
                  ? t("جاري التحميل...", "Loading...")
                  : t("وحدات تعليمية متاحة", "Available topics")}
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
            {t(
              "لا يوجد موضوع متاح لهذا القسم.",
              "No subjects available for this section.",
            )}
          </p>
        )}

        <div className="space-y-4">
          {cards.map((subject, index) => {
            const Icon = icons[index % icons.length];
            return (
              <SubjectCard
                key={subject._id}
                chapterNumber={index + 1}
                title={subject.name}
                description={
                  subject.description ||
                  t("تابع لـ", "Related to ") + subject.categoryName
                }
                lessonCount={subject.lessonsCount}
                color={colors[index % colors.length]}
                icon={<Icon className="w-7 h-7" />}
                onClick={() => navigate(`/subjects/${subject._id}`)}
              />
            );
          })}
        </div>
      </div>

      {/* Install App Button - Fixed Bottom Right */}
      <button className="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg hover:bg-slate-900 transition-all hover:shadow-xl">
        Install app
      </button>
    </div>
  );
}
