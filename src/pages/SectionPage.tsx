import { ChevronRight, GraduationCap, BookOpen, MessageCircle, Target, HeartPulse, Activity, GitBranch, Book } from 'lucide-react';
import { SubjectCard } from '@/app/components/SubjectCard';
import { useNavigate, useParams } from 'react-router';

export function SectionPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const subjects = [
    {
      chapterNumber: 1,
      title: 'أساسيات الممارسة التمريضية',
      description: 'تعرف على تعريفات التمريض والمعايير المهنية والاتجاهات وسلامة المريض',
      lessonCount: 6,
      color: '#8B5CF6',
      icon: <Activity className="w-7 h-7" />,
    },
    {
      chapterNumber: 2,
      title: 'التواصل',
      description: 'أتقن تقنيات التواصل العلاجي للرعاية الفعالة للمريض',
      lessonCount: 4,
      color: '#3B82F6',
      icon: <MessageCircle className="w-7 h-7" />,
    },
    {
      chapterNumber: 3,
      title: 'التفكير النقدي في ممارسة التمريض',
      description: 'طور مهارات التفكير النقدي وأثقن العملية التمريضية',
      lessonCount: 3,
      color: '#10B981',
      icon: <Target className="w-7 h-7" />,
    },
    {
      chapterNumber: 4,
      title: 'التقييم الصحي والفحص البدني',
      description: 'تعرف لى أنواع التقييم التمريضي وجمع البيانات والتوثيق وتقنيات الفحص البدني',
      lessonCount: 3,
      color: '#14B8A6',
      icon: <HeartPulse className="w-7 h-7" />,
    },
    {
      chapterNumber: 5,
      title: 'الأسس الفسيولوجية للممارسة التمريضية',
      description: 'تعرف على الاحتياجات الشائعة وضرر ماسلو والسلوك والأكسدة والتغذية',
      lessonCount: 3,
      color: '#10B981',
      icon: <GitBranch className="w-7 h-7" />,
    },
    {
      chapterNumber: 6,
      title: 'الاحتياجات الفسيولوجية: الإخراج والراحة والنشاط',
      description: 'تعرف على الإخراج البول والمعوي، والراحة والنوم وسلامة الجلد والنشاط الحياة اليومية',
      lessonCount: 3,
      color: '#EF4444',
      icon: <Activity className="w-7 h-7" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/home')}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
            <div className="text-right">
              <h1 className="font-bold text-gray-900 text-xl mb-1">
                أساسيات التمريض
              </h1>
              <p className="text-sm text-gray-500">
                وحدات تعليمية متاحة
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-l from-purple-100 via-blue-50 to-cyan-50 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-9 h-9 text-white" />
            </div>
            <div className="text-right flex-1">
              <h2 className="font-bold text-gray-900 mb-2">
                مرحبا بك في وحدات التعلم
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                محتوى تفاعلي مبسط وممتع للتعلم الفعال والتحضير للامتحانات
              </p>
            </div>
          </div>
        </div>

        {/* Subject Cards */}
        <div className="space-y-4">
          {subjects.map((subject, index) => (
            <SubjectCard
              key={index}
              chapterNumber={subject.chapterNumber}
              title={subject.title}
              description={subject.description}
              lessonCount={subject.lessonCount}
              color={subject.color}
              icon={subject.icon}
              onClick={() => navigate(`/subjects/${subject.chapterNumber}`)}
            />
          ))}
        </div>

        {/* Footer - Source Reference */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-start gap-3">
            <div className="flex-1 text-right">
              <div className="flex items-center justify-end gap-2 mb-2">
                <span className="font-bold text-gray-900">المصدر المعتمد</span>
                <Book className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                أساسيات التمريض - الكتاب الثاني، السنة الأولى | إعداد: د. محمد سيد محسن • صابه سليمان راشد | عبدالله شكري إسماعيل | محمد سعيد سعد د. هناء السيد محمد
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Install App Button - Fixed Bottom Right */}
      <button className="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg hover:bg-slate-900 transition-all hover:shadow-xl">
        Install app
      </button>
    </div>
  );
}
