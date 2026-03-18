import { Link } from "react-router";
import logo from "@/assets/49f4d4ec0481ed76cd81e909746833a5bcbe45b4.png";

export function SignUpPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-purple-100 to-gray-50 flex items-center justify-center px-6 py-12"
      dir="rtl"
    >
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <img
            src={logo}
            alt="College Logo"
            className="w-32 h-32 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Nursing students guide
          </h1>
          <p className="text-gray-600">إنشاء حساب جديد</p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            التسجيل
          </h2>

          <form className="space-y-5">
            {/* Student Name Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                اسم الطالب
              </label>
              <input
                type="text"
                placeholder="أدخل اسم الطالب"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              />
            </div>

            {/* Governorate Selection */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                المحافظة
              </label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent">
                <option value="">اختر المحافظة</option>
                <option value="القاهرة">القاهرة</option>
                <option value="الجيزة">الجيزة</option>
                <option value="الإسكندرية">الإسكندرية</option>
                <option value="الدقهلية">الدقهلية</option>
                <option value="البحر الأحمر">البحر الأحمر</option>
                <option value="البحيرة">البحيرة</option>
                <option value="الفيوم">الفيوم</option>
                <option value="الغربية">الغربية</option>
                <option value="الإسماعيلية">الإسماعيلية</option>
                <option value="المنوفية">المنوفية</option>
                <option value="المنيا">المنيا</option>
                <option value="القليوبية">القليوبية</option>
                <option value="الوادي الجديد">الوادي الجديد</option>
                <option value="السويس">السويس</option>
                <option value="اسوان">اسوان</option>
                <option value="اسيوط">اسيوط</option>
                <option value="بني سويف">بني سويف</option>
                <option value="بورسعيد">بورسعيد</option>
                <option value="دمياط">دمياط</option>
                <option value="الشرقية">الشرقية</option>
                <option value="جنوب سيناء">جنوب سيناء</option>
                <option value="كفر الشيخ">كفر الشيخ</option>
                <option value="مطروح">مطروح</option>
                <option value="الأقصر">الأقصر</option>
                <option value="قنا">قنا</option>
                <option value="شمال سيناء">شمال سيناء</option>
                <option value="سوهاج">سوهاج</option>
              </select>
            </div>

            {/* School Selection */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                المدرسة
              </label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent">
                <option value="">اختر المدرسة</option>
                <option value="مدرسة التمريض الفني بالمنيا">
                  مدرسة التمريض الفني بالمنيا
                </option>
                <option value="مدرسة التمريض الفني ببني سويف">
                  مدرسة التمريض الفني ببني سويف
                </option>
                <option value="مدرسة التمريض الفني بالفيوم">
                  مدرسة التمريض الفني بالفيوم
                </option>
                <option value="مدرسة التمريض الفني بأسيوط">
                  مدرسة التمريض الفني بأسيوط
                </option>
                <option value="مدرسة التمريض الفني بسوهاج">
                  مدرسة التمريض الفني بسوهاج
                </option>
                <option value="مدرسة التمريض الفني بقنا">
                  مدرسة التمريض الفني بقنا
                </option>
                <option value="مدرسة التمريض الفني بأسوان">
                  مدرسة التمريض الفني بأسوان
                </option>
                <option value="مدرسة التمريض الفني بالأقصر">
                  مدسة التمريض الفني بالأقصر
                </option>
                <option value="مدرسة التمريض الفني بالقاهرة">
                  مدرسة التمريض الفني بالقاهرة
                </option>
                <option value="مدرسة التمريض الفني بالإسكندرية">
                  مدرسة التمريض الفني بالإسكندرية
                </option>
                <option value="مدرسة التمريض الفني بالجيزة">
                  مدرسة التمريض الفني بالجيزة
                </option>
                <option value="مدرسة التمريض الفني بالدقهلية">
                  مدرسة التمريض الفني بالدقهلية
                </option>
              </select>
            </div>

            {/* Grade Selection */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                الصف الدراسي
              </label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent">
                <option value="">اختر الصف</option>
                <option value="1">الصف الأول</option>
                <option value="2">الصف الثاني</option>
                <option value="3">الصف الثالث</option>
              </select>
            </div>

            {/* Class Number Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                رقم الفصل
              </label>
              <input
                type="text"
                placeholder="أدخل رقم الفصل"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              />
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-[#5b3a9d] text-white py-3 rounded-lg font-semibold hover:bg-[#4a2d7f] transition-colors shadow-md"
            >
              إنشاء حساب
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500 text-sm">أو</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-gray-600">
              لديك حساب بالفعل؟{" "}
              <Link
                to="/login"
                className="text-[#8b5cf6] font-semibold hover:underline"
              >
                تسجيل الدخول
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
