import { Search, Lightbulb, BookOpen, Hand, Heart, Wrench, Link, FileText, TestTube, Briefcase, Info, Palette, GraduationCap } from "lucide-react";
import { SectionCard } from "@/app/components/SectionCard";
import logo from "@/assets/49f4d4ec0481ed76cd81e909746833a5bcbe45b4.png";
import { useNavigate } from "react-router";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Language Selector */}
      <div className="fixed top-6 left-6 flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm z-50">
        <span className="text-sm font-medium">EN</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" strokeWidth="2" />
        </svg>
      </div>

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
            Nursing students guide
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 pb-24">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="ابحث في جميع الأقسام..."
              className="w-full bg-white rounded-full px-6 py-4 pr-12 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-purple-100 rounded-2xl p-6 mb-12 flex items-start gap-3">
          <Lightbulb className="w-6 h-6 text-[#8b5cf6] flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-[#8b5cf6] font-bold mb-1">معلومة تمريضية اليوم</h3>
            <p className="text-gray-600 text-sm">
              درجة حرارة الجسم الطبيعية 37.5-36.5 درجة مئوية.
            </p>
          </div>
        </div>

        {/* Grade 1 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center border-b-2 border-purple-400 inline-block pb-2">
            الصف الأول
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <SectionCard
              icon={<BookOpen className="w-7 h-7 text-white" />}
              title="النظري"
              bgColor="bg-[#2196f3]"
              onClick={() => navigate("/sections/1")}
            />
            <SectionCard
              icon={<Hand className="w-7 h-7 text-white" />}
              title="العملي"
              bgColor="bg-[#ff9800]"
              onClick={() => navigate("/sections/2")}
            />
          </div>
        </section>

        {/* Grade 2 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center border-b-2 border-purple-400 inline-block pb-2">
            الصف الثاني
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <SectionCard
              icon={<BookOpen className="w-7 h-7 text-white" />}
              title="النظري"
              bgColor="bg-[#8b5cf6]"
              onClick={() => navigate("/sections/3")}
            />
            <SectionCard
              icon={<Wrench className="w-7 h-7 text-white" />}
              title="العملي"
              bgColor="bg-[#8b5cf6]"
              onClick={() => navigate("/sections/4")}
            />
            <SectionCard
              icon={<Heart className="w-7 h-7 text-white" />}
              title="صحة المجتمع"
              bgColor="bg-[#14b8a6]"
              onClick={() => navigate("/sections/5")}
            />
          </div>
        </section>

        {/* Grade 3 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center border-b-2 border-purple-400 inline-block pb-2">
            الصف الثالث
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <SectionCard
              icon={<GraduationCap className="w-7 h-7 text-white" />}
              title="الصف الثالث"
              bgColor="bg-gray-400"
              onClick={() => navigate("/sections/6")}
              badge="قريبا"
            />
          </div>
        </section>

        {/* Shared Resources */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center border-b-2 border-purple-400 inline-block pb-2">
            الموارد المشتركة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <SectionCard
              icon={<Wrench className="w-7 h-7 text-white" />}
              title="الأدوية الطبية"
              bgColor="bg-[#64748b]"
              onClick={() => navigate("/subjects/1")}
            />
            <SectionCard
              icon={<FileText className="w-7 h-7 text-white" />}
              title="المصطلحات الطبية"
              bgColor="bg-[#2196f3]"
              onClick={() => navigate("/lessons/1")}
            />
            <SectionCard
              icon={<Link className="w-7 h-7 text-white" />}
              title="دليل الأدوية"
              bgColor="bg-[#8b5cf6]"
              onClick={() => navigate("/subjects/2")}
            />
            <SectionCard
              icon={
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L4 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-8-3zm0 18c-4.41-1.08-7-5.94-7-10V6.3l7-2.85v16.55z"/>
                  <path d="M10.5 14.5l-2-2-1.5 1.5L10.5 17.5l6-6-1.5-1.5z" />
                </svg>
              }
              title="الإسعافات الأولية"
              bgColor="bg-[#ef4444]"
              onClick={() => navigate("/sections/6")}
            />
            <SectionCard
              icon={<FileText className="w-7 h-7 text-white" />}
              title="المشاكل التمريضية"
              bgColor="bg-[#8b5cf6]"
              onClick={() => navigate("/lessons/2")}
            />
            <SectionCard
              icon={<TestTube className="w-7 h-7 text-white" />}
              title="قيم التحاليل المخبرية"
              bgColor="bg-[#ec4899]"
              onClick={() => navigate("/lessons/3")}
            />
          </div>
        </section>

        {/* Tools */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center border-b-2 border-purple-400 inline-block pb-2">
            الأدوات
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <SectionCard
              icon={<Palette className="w-7 h-7 text-white" />}
              title="اختبر نفسك"
              bgColor="bg-[#14b8a6]"
              onClick={() => navigate("/quiz/1")}
            />
            <SectionCard
              icon={<Info className="w-7 h-7 text-white" />}
              title="عن التطبيق"
              bgColor="bg-[#2196f3]"
              onClick={() => navigate("/home")}
            />
            <SectionCard
              icon={<Briefcase className="w-7 h-7 text-white" />}
              title="الحاليب السريرية"
              bgColor="bg-[#ff9800]"
              onClick={() => navigate("/sections/6")}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
