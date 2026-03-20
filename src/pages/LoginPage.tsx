import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import logo from "@/assets/49f4d4ec0481ed76cd81e909746833a5bcbe45b4.png";
import { login, setAuthToken } from "@/services/api";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitch } from "@/app/components/LanguageSwitch";

type DialogProps = {
  open: boolean;
  type: "success" | "error";
  title: string;
  message: string;
  onClose: () => void;
};

const Dialog = ({ open, type, title, message, onClose }: DialogProps) => {
  if (!open) return null;
  const tone =
    type === "success"
      ? "bg-emerald-50 border-emerald-200 text-emerald-800"
      : "bg-rose-50 border-rose-200 text-rose-800";
  const badge =
    type === "success"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-rose-100 text-rose-700";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className={`relative w-full max-w-md rounded-2xl border ${tone} shadow-2xl backdrop-blur`}>
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${badge}`}>
              {type === "success" ? "✓" : "!"}
            </span>
            <h3 className="text-lg font-bold">{title}</h3>
          </div>
          <p className="text-sm leading-relaxed whitespace-pre-line">{message}</p>
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#5b3a9d] rounded-lg shadow hover:bg-[#4a2d7f] transition-colors"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export function LoginPage() {
  const navigate = useNavigate();
  const { lang, dir } = useLanguage();
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState<DialogProps | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!id.trim() || !name.trim()) {
      setModal({
        open: true,
        type: "error",
        title: t("بيانات ناقصة", "Missing information"),
        message: t("الاسم والرقم التعريفي مطلوبان.", "Name and ID are required."),
        onClose: () => setModal(null),
      });
      return;
    }

    try {
      setLoading(true);
      const { data } = await login({ id: id.trim(), name: name.trim() });
      setAuthToken(data.token);
      setModal({
        open: true,
        type: "success",
        title: t("تم تسجيل الدخول", "Signed in"),
        message: t(
          `أهلاً ${data.user.name}! يتم تحويلك للواجهة الرئيسية الآن.`,
          `Welcome ${data.user.name}! Redirecting to your dashboard.`
        ),
        onClose: () => {
          setModal(null);
          navigate("/home");
        },
      });
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.errors?.[0]?.msg ||
        t("فشل تسجيل الدخول. الرجاء المحاولة مجدداً.", "Login failed. Please try again.");
      setModal({
        open: true,
        type: "error",
        title: t("فشل تسجيل الدخول", "Login failed"),
        message,
        onClose: () => setModal(null),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-purple-100 to-gray-50 flex items-center justify-center px-6"
      dir={dir}
    >
      <LanguageSwitch />
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <img
            src={logo}
            alt="College Logo"
            className="w-32 h-32 mx-auto mb-4"
          />

          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {t("دليل طلاب التمريض", "Nursing students guide")}
          </h1>

          <p className="text-gray-600">{t("تسجيل الدخول", "Sign in")}</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            {t("تسجيل الدخول", "Sign in")}
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Student Name Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t("اسم الطالب", "Student name")}
              </label>
              <input
                type="text"
                placeholder={t("أدخل اسم الطالب", "Enter student name")}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Student ID Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t("الرقم التعريفي", "Student ID")}
              </label>
              <input
                type="text"
                placeholder={t("أدخل الرقم التعريفي", "Enter student ID")}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#5b3a9d] text-white py-3 rounded-lg font-semibold hover:bg-[#4a2d7f] transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? t("جاري التسجيل...", "Signing in...") : t("تسجيل الدخول", "Sign in")}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500 text-sm">{t("أو", "or")}</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-gray-600">
              {t("ليس لديك حساب؟", "Don't have an account?")}
              <Link
                to="/signup"
                className="text-[#8b5cf6] font-semibold hover:underline ml-1"
              >
                {t("إنشاء حساب جديد", "Create one")}
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Dialog */}
      <Dialog
        open={Boolean(modal)}
        type={modal?.type || "success"}
        title={modal?.title || ""}
        message={modal?.message || ""}
        onClose={modal?.onClose || (() => setModal(null))}
      />
    </div>
  );
}
