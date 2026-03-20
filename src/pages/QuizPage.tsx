import { ChevronRight, CheckCircle } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { QuestionCard } from "@/app/components/QuestionCard";
import {
  fetchQuizByLesson,
  submitQuiz,
  Quiz,
  QuizQuestion,
} from "@/services/api";
import { useLanguage } from "../contexts/LanguageContext";

type AnswerMap = Record<string, number>;

export function QuizPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { dir, lang } = useLanguage();
  const t = useCallback((ar: string, en: string) => (lang === "ar" ? ar : en), [lang]);

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [correctCount, setCorrectCount] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      navigate("/home");
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        const { data } = await fetchQuizByLesson(id);
        setQuiz(data);
      } catch (err: any) {
        const status = err?.response?.status;
        const message =
          status === 401
            ? t(
                "الرجاء تسجيل الدخول للوصول إلى الاختبارات.",
                "Please log in to access quizzes.",
              )
            : err?.response?.data?.message ||
              t(
                "لم يتم إعداد اختبار لهذا الدرس حتى الآن.",
                "No quiz has been set up for this lesson yet.",
              );
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, lang]);

  const questions = useMemo<QuizQuestion[]>(() => quiz?.questions || [], [quiz]);
  const totalQuestions = questions.length;

  const handleAnswer = async (selectedIndex: number, isCorrect: boolean) => {
    if (!questions[currentQuestion]) return;

    const questionId = questions[currentQuestion]._id;
    setAnswers((prev) => ({ ...prev, [questionId]: selectedIndex }));
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    const nextIndex = currentQuestion + 1;
    if (nextIndex >= totalQuestions) {
      await finalizeQuiz({ [questionId]: selectedIndex });
    } else {
      setCurrentQuestion(nextIndex);
    }
  };

  const finalizeQuiz = async (latestAnswer?: AnswerMap) => {
    const combined = { ...answers, ...(latestAnswer || {}) };
    setShowResult(true);

    if (!quiz) return;
    try {
      await submitQuiz({
        quizId: quiz._id,
        answers: Object.entries(combined).map(
          ([questionId, selectedAnswer]) => ({
            questionId,
            selectedAnswer,
          }),
        ),
      });
    } catch (err) {
      // No-op: keep local result even if submission fails
      console.error("Failed to submit quiz attempt", err);
    }
  };

  const handleNextQuestion = () => {
    if (!showResult && currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (!showResult && currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" dir={dir}>
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
            <div className="text-right">
              <h1 className="text-xl font-bold text-gray-900">
                {t("الاختبار الذاتي", "Self-Assessment Quiz")}
              </h1>
              <p className="text-sm text-gray-500">
                {loading
                  ? t("جاري التحميل...", "Loading...")
                  : t(
                      `السؤال ${Math.min(
                        currentQuestion + 1,
                        totalQuestions,
                      )} من ${totalQuestions}`,
                      `Question ${Math.min(
                        currentQuestion + 1,
                        totalQuestions,
                      )} of ${totalQuestions}`,
                    )}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        {!loading && !error && questions[currentQuestion] && !showResult && (
          <QuestionCard
            question={questions[currentQuestion].question}
            options={questions[currentQuestion].options}
            correctAnswer={questions[currentQuestion].correctAnswer}
            onAnswer={handleAnswer}
          />
        )}

        {/* Navigation Buttons */}
        {totalQuestions > 1 && !showResult && !error && (
          <div className="flex gap-4 mt-6">
            {currentQuestion > 0 && (
              <button
                onClick={handlePreviousQuestion}
                className="flex-1 py-3 px-6 rounded-2xl border-2 border-purple-500 text-purple-600 font-semibold hover:bg-purple-50 transition-colors"
              >
                {t("السؤال السابق", "Previous Question")}
              </button>
            )}
            {currentQuestion < totalQuestions - 1 ? (
              <button
                onClick={handleNextQuestion}
                className="flex-1 py-3 px-6 rounded-2xl bg-purple-500 text-white font-semibold hover:bg-purple-600 transition-colors"
              >
                {t("السؤال التالي", "Next Question")}
              </button>
            ) : (
              <button
                onClick={() => finalizeQuiz()}
                className="flex-1 py-3 px-6 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
              >
                {t("إنهاء الاختبار", "Finish Quiz")}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Install App Button - Fixed Bottom Right */}
      <div className="fixed bottom-6 left-6">
        <button className="bg-slate-800 text-white px-6 py-3 rounded-xl hover:bg-slate-900 transition-colors shadow-lg">
          {t("تثبيت التطبيق", "Install app")}
        </button>
      </div>

      {showResult && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              {t("اكتمل الاختبار بنجاح!", "Quiz Completed Successfully!")}
            </h3>
            <p className="text-gray-700">
              {t("عدد الإجابات الصحيحة:", "Correct answers:")} {correctCount}{" "}
              {t("من أصل", "out of")} {totalQuestions}
            </p>
            <div className="space-y-3">
              <button
                onClick={() => navigate(`/lessons/${id}`)}
                className="w-full bg-purple-600 text-white py-3 rounded-2xl font-semibold hover:bg-purple-700 transition-colors"
              >
                {t("عودة إلى الدرس", "Back to Lesson")}
              </button>
              <button
                onClick={() => navigate("/home")}
                className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-2xl font-semibold hover:bg-gray-50 transition-colors"
              >
                {t("الصفحة الرئيسية", "Home Page")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
