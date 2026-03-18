import { ChevronRight, BookOpen } from 'lucide-react';
import { LessonCard } from '@/app/components/LessonCard';
import { useNavigate, useParams } from 'react-router';

export function SubjectPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const lessons = [
    {
      lessonNumber: 2,
      title: 'معايير الممارسة والأداء المهني',
      objectives: 3,
    },
    {
      lessonNumber: 3,
      title: 'أدوار الممرض ووظائفه',
      objectives: 3,
    },
    {
      lessonNumber: 4,
      title: 'الأخلاقيات في التمريض',
      objectives: 3,
    },
    {
      lessonNumber: 5,
      title: 'سلامة المريض',
      objectives: 3,
    },
    {
      lessonNumber: 6,
      title: 'مفاهيم الصحة والمرض',
      objectives: 3,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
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
                أساسيات الممارسة التمريضية
              </h1>
              <p className="text-sm text-gray-500">
                الفصل 1
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Lesson Cards */}
        <div className="space-y-4">
          {lessons.map((lesson, index) => (
            <LessonCard
              key={index}
              lessonNumber={lesson.lessonNumber}
              title={lesson.title}
              objectives={lesson.objectives}
              onClick={() => navigate(`/lessons/${lesson.lessonNumber}`)}
            />
          ))}

          {/* Chapter Summary Card - Special */}
          <LessonCard
            lessonNumber={0}
            title="ملخص الفصل"
            objectives={0}
            customSubtitle="مراجعة شاملة وثابتة للامتحان"
            isSpecial={true}
            specialIcon={<BookOpen className="w-7 h-7" />}
            specialColor="#14B8A6"
            onClick={() => navigate(`/lessons/summary`)}
          />
        </div>
      </div>

      {/* Install App Button - Fixed Bottom Right */}
      <button className="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg hover:bg-slate-900 transition-all hover:shadow-xl">
        Install app
      </button>
    </div>
  );
}
