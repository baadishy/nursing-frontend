import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import logoImage from "@/assets/0a25ba6dde68c0e719c5ced37aed79ff9e4aa44c.png";
import { useLanguage } from "@/contexts/LanguageContext";
import { loadStoredToken } from "@/services/api";

export function LandingPage() {
  const navigate = useNavigate();
  const { lang, dir } = useLanguage();
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    setHasToken(!!loadStoredToken());
  }, []);

  return (
    <div
      className="min-h-screen bg-white flex items-center justify-center px-6"
      dir={dir}
    >
      <div className="max-w-xl w-full space-y-10">
        {/* Header Section */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-purple-700">
            {t("دليل طلاب التمريض", "Nursing Students Guide")}
          </h1>

          <h2 className="text-3xl md:text-4xl font-bold text-purple-600">
            {t(
              "إدارة التدريب والتدريس بالمنيا",
              "Training & Teaching Department - Minya",
            )}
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
              {t(
                "إدارة التدريب والتدريس بالمنيا",
                "Training & Teaching Department - Minya",
              )}
            </p>

            <p className="text-gray-600 text-base">
              {t("مرحبا بكم", "Welcome")}
            </p>
          </div>
        </div>

        {/* Primary Actions */}
        <div className="space-y-4">
          {hasToken && (
            <button
              onClick={() => navigate("/home")}
              className="w-full bg-green-600 text-white px-8 py-4 rounded-full shadow-lg hover:bg-green-700 transition-colors text-lg font-semibold"
            >
              {t("انتقال إلى الرئيسية", "Go to Home")}
            </button>
          )}

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-purple-600 text-white px-8 py-4 rounded-full shadow-lg hover:bg-purple-700 transition-colors text-lg font-semibold"
          >
            {t("تسجيل الدخول", "Sign In")}
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="w-full bg-white text-purple-600 px-8 py-4 rounded-full shadow-lg hover:bg-purple-50 transition-colors text-lg font-semibold border-2 border-purple-600"
          >
            {t("إنشاء حساب جديد", "Create Account")}
          </button>
        </div>
      </div>
    </div>
  );
}
