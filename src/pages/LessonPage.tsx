import { ChevronRight, Target, BookOpen, Lightbulb, Activity, CheckCircle, Type, ArrowLeft, Info } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { CollapsibleSection } from '@/app/components/CollapsibleSection';

export function LessonPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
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
              <p className="text-sm text-gray-500 mb-1">التقييم التمريضي والتدخل المبكر</p>
              <h1 className="text-xl font-bold text-gray-900">التقييم: التعريف والغرض والأنواع</h1>
            </div>
          </div>
        </div>

        {/* Main Content - Collapsible Sections */}
        <div className="space-y-4 mb-24">
          {/* Learning Objectives */}
          <CollapsibleSection
            title="أهداف التعلم"
            icon={<Target className="w-6 h-6 text-purple-600" />}
            iconBgColor="bg-purple-100"
            defaultOpen={true}
            backgroundColor="bg-purple-50"
          >
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">تعريف التقييم التمريضي</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">تحديد الغرض من التقييمات</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">التمييز بين أنواع التقييم</p>
              </div>
            </div>
          </CollapsibleSection>

          {/* Lesson Explanation */}
          <CollapsibleSection
            title="شرح الدرس"
            icon={<BookOpen className="w-6 h-6 text-orange-600" />}
            iconBgColor="bg-orange-100"
            defaultOpen={true}
          >
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                التقييم هو عنصر أساسي في الممارسة التمريضية. مطلوب لتخطيط وتقديم الرعاية المتمحورة حول المريض والأسرة، يمكن تسمية التقييم "عاصمة أو أساس العملية التمريضية.
              </p>
              <p>
                التقييم هو عملية يقوم فيها الممرض، بجمع ومز وتحليل المعلومات الصحية للمريض باستخدام أدوات منبه على الأداة لمعرفة المزيد عن الصحة العامة للمريض وأعراضه وصعابته.
              </p>
              <p>
                الغرض من التقييمات الحصول على بيانات أساسية، تحديد وإدارة مشاكل المريض (الفعلية والمحتملة)، تقييم معالية الرعاية التمريضية، توثر العلاقة بين الممرض والمريض، ونماذج الأحكام السريرية.
              </p>
              <p>
                أنواع التقييم: (1) التقييم الشامل الأول – يوفر بيانات أساسية تشمل التاريخ الصحي الكامل والفحوص الجسم والطعور ��لعام والتحرم الجسدي والتشخيص الطبي والنفسي والسلوك الصحي وعائدة (ABCD) (2) التقييم المركز أو المستمر – مجدود بالمظاهر الصحية المحتملة أو بحالة صحية معدنة في جانب صحية في الجائلة الحالية محدودة. عندما أفشير، انمي لن تغيرانهم في الحالة الحديثة.
              </p>
            </div>
          </CollapsibleSection>

          {/* Key Concepts */}
          <CollapsibleSection
            title="المفاهيم الرئيسية"
            icon={<Lightbulb className="w-6 h-6 text-cyan-600" />}
            iconBgColor="bg-cyan-100"
            defaultOpen={false}
          >
            <div className="space-y-3">
              <div className="pb-3 border-b border-gray-200">
                <p className="font-semibold text-gray-900 mb-1">التقييم:</p>
                <p className="text-gray-600 text-sm">عملية جمع وموز وتحليل المعلومات الصحية للمريض</p>
              </div>
              <div className="pb-3 border-b border-gray-200">
                <p className="font-semibold text-gray-900 mb-1">التقييم الشامل الأول:</p>
                <p className="text-gray-600 text-sm">يجمع يانات أساسية كاملة عند القبول في مؤسسة الرعاية الصحية</p>
              </div>
              <div className="pb-3 border-b border-gray-200">
                <p className="font-semibold text-gray-900 mb-1">التقييم المركز:</p>
                <p className="text-gray-600 text-sm">تقييم محدود يركز على + مظاهر أو أحدجات صحية محددة</p>
              </div>
              <div className="pb-3 border-b border-gray-200">
                <p className="font-semibold text-gray-900 mb-1">تقييم الطوارئ:</p>
                <p className="text-gray-600 text-sm">تقييم ABCD للمشاكل المهددة للحياة</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">إعادة التقييم بعد مُقرر:</p>
                <p className="text-gray-600 text-sm">إعادة تقييم دورية لمقارنة الحالة الحالية بالبيانات الأساسية</p>
              </div>
            </div>
          </CollapsibleSection>

          {/* Clinical Connection */}
          <CollapsibleSection
            title="الربط السريري"
            icon={<Activity className="w-6 h-6 text-teal-600" />}
            iconBgColor="bg-teal-100"
            defaultOpen={false}
            backgroundColor="bg-teal-50"
          >
            <div className="space-y-3">
              <div className="text-gray-800 font-semibold mb-2">
                أنواع التقييم في الممارسة
              </div>
              <p className="text-gray-700">
                عند قبول المريض في المستشفى، تقوم بإجراء تقييم شامل أول، خلال كل وردية، تقوم بفحصات مستمرة، إذا أصبح المريض ضمال غير مستقر، تقوم بتقييم طوارئ ABCD
              </p>
            </div>
          </CollapsibleSection>

          {/* Quick Review Points */}
          <CollapsibleSection
            title="نقاط المراجعة السريعة"
            icon={<CheckCircle className="w-6 h-6 text-amber-600" />}
            iconBgColor="bg-amber-100"
            defaultOpen={false}
            backgroundColor="bg-amber-50"
          >
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">التقييم هو أساس العملية التمريضية</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">4 أنواع شامل أول + و مركز طوارئ (ABCD)، إعادة تقييم بعد مقرر</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">الغرض يشمل البيانات الأساسية وتحديد المشاكل والحكم السريري</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">التقييم وبتناسل، ويستمر مع كل تفاعل بين الممرض والمريض</p>
              </div>
            </div>
          </CollapsibleSection>

          {/* Medical Terminology */}
          <CollapsibleSection
            title="المصطلحات الطبية"
            icon={<Type className="w-6 h-6 text-purple-600" />}
            iconBgColor="bg-purple-100"
            defaultOpen={false}
          >
            <div className="space-y-3">
              <div className="pb-3 border-b border-gray-200">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-purple-600 font-semibold text-sm">ABCD</span>
                  <p className="text-gray-600 text-sm flex-1">Airway, Breathing, Circulation, Disability</p>
                </div>
              </div>
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-purple-600 font-semibold text-sm">Baseline Data</span>
                  <p className="text-gray-600 text-sm flex-1">Initial set of observations used for comparison</p>
                </div>
              </div>
            </div>
          </CollapsibleSection>
        </div>

        {/* Bottom Navigation - Fixed */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            {/* Install App Button */}
            <button className="bg-slate-800 text-white px-6 py-2.5 rounded-lg hover:bg-slate-900 transition-colors text-sm font-medium whitespace-nowrap">
              Install app
            </button>

            {/* Self Test Link */}
            <button 
              onClick={() => navigate(`/quiz/${id}`)}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <Info className="w-5 h-5" />
              <span className="text-sm font-medium">ا��تبار ذاتي</span>
            </button>

            {/* Next Lesson Button */}
            <button className="flex-1 bg-purple-600 text-white py-3 px-6 rounded-xl hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 font-semibold">
              <ArrowLeft className="w-5 h-5" />
              <span>الدرس التالي</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
