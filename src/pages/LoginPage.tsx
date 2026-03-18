import { Link } from "react-router";
import logo from "@/assets/49f4d4ec0481ed76cd81e909746833a5bcbe45b4.png";

export function LoginPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-purple-100 to-gray-50 flex items-center justify-center px-6"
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
          <p className="text-gray-600">تسجيل الدخول</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            تسجيل الدخول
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

            {/* Student ID Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                الرقم التعريفي
              </label>
              <input
                type="text"
                placeholder="أدخل الرقم التعريفي"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#5b3a9d] text-white py-3 rounded-lg font-semibold hover:bg-[#4a2d7f] transition-colors shadow-md"
            >
              تسجيل الدخول
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500 text-sm">أو</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-gray-600">
              ليس لديك حساب؟{" "}
              <Link
                to="/signup"
                className="text-[#8b5cf6] font-semibold hover:underline"
              >
                إنشاء حساب جديد
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
