import { useNavigate } from "react-router";
import logoImage from "@/assets/0a25ba6dde68c0e719c5ced37aed79ff9e4aa44c.png";

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6" dir="rtl">
      <div className="max-w-xl w-full space-y-10">
        {/* Header Section */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-purple-700">
            Nursing Students Guide
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-purple-600">
            دليل طلاب التمريض
          </h2>

          <div className="flex justify-center">
            <img
              src={logoImage}
              alt="Nursing College Logo"
              className="w-48 h-48 object-contain"
            />
          </div>

          <div className="space-y-2">
            <p className="text-gray-700 text-lg">
              إدارة التدريب والتدريس بالمنيا
            </p>
            <p className="text-gray-600 text-base">
              Training and Teaching Department - Minya
            </p>
          </div>
        </div>

        {/* Primary Actions */}
        <div className="space-y-4">
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-purple-600 text-white px-8 py-4 rounded-full shadow-lg hover:bg-purple-700 transition-colors text-lg font-semibold"
          >
            تسجيل الدخول / Sign In
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="w-full bg-white text-purple-600 px-8 py-4 rounded-full shadow-lg hover:bg-purple-50 transition-colors text-lg font-semibold border-2 border-purple-600"
          >
            إنشاء حساب جديد / Sign Up
          </button>
          {/* <button
            onClick={() => navigate("/home")}
            className="w-full bg-gray-900 text-white px-8 py-4 rounded-full shadow-lg hover:bg-gray-800 transition-colors text-lg font-semibold"
          >
            تصفح الدليل / Browse the guide
          </button> */}
        </div>
      </div>
    </div>
  );
}
