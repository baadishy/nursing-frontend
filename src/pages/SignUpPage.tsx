import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import logo from "@/assets/49f4d4ec0481ed76cd81e909746833a5bcbe45b4.png";
import { signup } from "@/services/api";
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

const governorates = [
  "القاهرة",
  "الجيزة",
  "الإسكندرية",
  "الدقهلية",
  "البحر الأحمر",
  "البحيرة",
  "الفيوم",
  "الغربية",
  "الإسماعيلية",
  "المنوفية",
  "المنيا",
  "القليوبية",
  "الوادي الجديد",
  "السويس",
  "أسوان",
  "أسيوط",
  "بني سويف",
  "بورسعيد",
  "دمياط",
  "الشرقية",
  "جنوب سيناء",
  "كفر الشيخ",
  "مطروح",
  "الأقصر",
  "قنا",
  "شمال سيناء",
  "سوهاج",
];

const grades = [
  { labelAr: "الصف الأول", labelEn: "Grade 1", value: "1" },
  { labelAr: "الصف الثاني", labelEn: "Grade 2", value: "2" },
  { labelAr: "الصف الثالث", labelEn: "Grade 3", value: "3" },
];

export function SignUpPage() {
  const navigate = useNavigate();
  const { lang, dir } = useLanguage();
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  const [form, setForm] = useState({
    name: "",
    governorate: "",
    schoolName: "",
    grade: "",
    classNumber: "",
  });
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState<DialogProps | null>(null);

  const updateField = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.governorate ||
      !form.schoolName.trim() ||
      !form.grade ||
      !form.classNumber.trim()
    ) {
      setModal({
        open: true,
        type: "error",
        title: t("حقل أو أكثر فارغ", "Missing information"),
        message: t("جميع الحقول مطلوبة.", "All fields are required."),
        onClose: () => setModal(null),
      });
      return;
    }

    try {
      setLoading(true);
      const { data } = await signup({
        name: form.name.trim(),
        governorate: form.governorate,
        schoolName: form.schoolName.trim(),
        grade: form.grade,
        classNumber: form.classNumber.trim(),
      });

      setForm({
        name: "",
        governorate: "",
        schoolName: "",
        grade: "",
        classNumber: "",
      });

      setModal({
        open: true,
        type: "success",
        title: t("تم إنشاء الحساب", "Account created"),
        message: t(
          `احفظ هذه البيانات:\nالاسم: ${data.user.name}\nالمعرف: ${data.user.id}\nسيتم تفعيل حسابك بعد موافقة المشرف.`,
          `Save these details:\nName: ${data.user.name}\nID: ${data.user.id}\nYour account will be activated after admin approval.`
        ),
        onClose: () => {
          setModal(null);
          navigate("/login");
        },
      });
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.errors?.[0]?.msg ||
        t("فشل إرسال الطلب. الرجاء المحاولة مجدداً.", "Signup failed. Please try again.");
      setModal({
        open: true,
        type: "error",
        title: t("فشل التسجيل", "Signup failed"),
        message,
        onClose: () => setModal(null),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-purple-100 to-gray-50 flex items-center justify-center px-6 py-12"
      dir={dir}
    >
      <LanguageSwitch />
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <img
            src={logo}
            alt={t("شعار الكلية", "College Logo")}
            className="w-32 h-32 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {t("دليل طلاب التمريض", "Nursing students guide")}
          </h1>
          <p className="text-gray-600">
            {t("إنشاء حساب جديد", "Create a new account")}
          </p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            {t("التسجيل", "Sign up")}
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
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
            </div>

            {/* Governorate Selection */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t("المحافظة", "Governorate")}
              </label>
              <select
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                value={form.governorate}
                onChange={(e) => updateField("governorate", e.target.value)}
              >
                <option value="">
                  {t("اختر المحافظة", "Select governorate")}
                </option>
                {governorates.map((gov) => (
                  <option key={gov} value={gov}>
                    {gov}
                  </option>
                ))}
              </select>
            </div>

            {/* School Selection */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t("المدرسة", "School")}
              </label>
              <input
                type="text"
                placeholder={t(
                  "مثلاً: مدرسة التمريض الفني",
                  "e.g. Technical Nursing School",
                )}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                value={form.schoolName}
                onChange={(e) => updateField("schoolName", e.target.value)}
              />
            </div>

            {/* Grade Selection */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t("الصف الدراسي", "Grade")}
              </label>
              <select
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                value={form.grade}
                onChange={(e) => updateField("grade", e.target.value)}
              >
                <option value="">{t("اختر الصف", "Select grade")}</option>
                {grades.map((grade) => (
                  <option key={grade.value} value={grade.value}>
                    {t(grade.labelAr, grade.labelEn)}
                  </option>
                ))}
              </select>
            </div>

            {/* Class Number Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t("رقم الفصل", "Class number")}
              </label>
              <input
                type="text"
                placeholder={t("أدخل رقم الفصل", "Enter class number")}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                value={form.classNumber}
                onChange={(e) => updateField("classNumber", e.target.value)}
              />
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#5b3a9d] text-white py-3 rounded-lg font-semibold hover:bg-[#4a2d7f] transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading
                ? t("جار إرسال الطلب...", "Submitting...")
                : t("إنشاء حساب", "Create account")}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500 text-sm">{t("أو", "or")}</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-gray-600">
              {t("لديك حساب بالفعل؟", "Already have an account?")} {" "}
              <Link
                to="/login"
                className="text-[#8b5cf6] font-semibold hover:underline"
              >
                {t("تسجيل الدخول", "Sign in")}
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
