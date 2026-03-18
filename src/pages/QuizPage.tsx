import { ChevronRight, CheckCircle } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { QuestionCard } from '@/app/components/QuestionCard';
import { useState } from 'react';

export function QuizPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Sample quiz data
  const quizData = [
    {
      question: 'أي نوع من التقييم يتم عند القبول في مؤسسة الرعاية الصحية؟',
      options: [
        'تقييم الطوارئ',
        'التقييم الشامل الأول',
        'التقييم المركز',
        'إعادة التقييم بعد فترة',
      ],
      correctAnswer: 1,
    },
    {
      question: 'ما هو الغرض الرئيسي من التقييم التمريضي؟',
      options: [
        'توثيق المعلومات فقط',
        'جمع وتحليل المعلومات الصحية للمريض',
        'إعطاء الأدوية',
        'قياس العلامات الحيوية',
      ],
      correctAnswer: 1,
    },
    {
      question: 'ماذا يعني ABCD في تقييم الطوارئ؟',
      options: [
        'Assessment, Breathing, Care, Documentation',
        'Airway, Blood, Cardiac, Diagnosis',
        'Airway, Breathing, Circulation, Disability',
        'Assessment, Basic, Critical, Data',
      ],
      correctAnswer: 2,
    },
  ];

  const totalQuestions = quizData.length;

  const handleAnswer = (_selectedIndex: number, isCorrect: boolean) => {
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    if (currentQuestion >= totalQuestions - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (!showResult && currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (!showResult && currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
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
              <h1 className="text-xl font-bold text-gray-900">اختبار ذاتي</h1>
              <p className="text-sm text-gray-500">
                السؤال {currentQuestion + 1} من {totalQuestions}
              </p>
            </div>
          </div>
        </div>

        {/* Question Card */}
        {!showResult && (
          <QuestionCard
            question={quizData[currentQuestion].question}
            options={quizData[currentQuestion].options}
            correctAnswer={quizData[currentQuestion].correctAnswer}
            onAnswer={handleAnswer}
          />
        )}

        {/* Navigation Buttons */}
        {totalQuestions > 1 && !showResult && (
          <div className="flex gap-4 mt-6">
            {currentQuestion > 0 && (
              <button
                onClick={handlePreviousQuestion}
                className="flex-1 py-3 px-6 rounded-2xl border-2 border-purple-500 text-purple-600 font-semibold hover:bg-purple-50 transition-colors"
              >
                السؤال السابق
              </button>
            )}
            {currentQuestion < totalQuestions - 1 ? (
              <button
                onClick={handleNextQuestion}
                className="flex-1 py-3 px-6 rounded-2xl bg-purple-500 text-white font-semibold hover:bg-purple-600 transition-colors"
              >
                السؤال التالي
              </button>
            ) : (
              <button
                onClick={() => setShowResult(true)}
                className="flex-1 py-3 px-6 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
              >
                إنهاء الاختبار
              </button>
            )}
          </div>
        )}
      </div>

      {/* Install App Button - Fixed Bottom Right */}
      <div className="fixed bottom-6 left-6">
        <button className="bg-slate-800 text-white px-6 py-3 rounded-xl hover:bg-slate-900 transition-colors shadow-lg">
          Install app
        </button>
      </div>

      {showResult && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">تم إنهاء الاختبار</h3>
            <p className="text-gray-700">
              الإجابات الصحيحة: {correctCount} من {totalQuestions}
            </p>
            <div className="space-y-3">
              <button
                onClick={() => navigate(`/lessons/${(Number(id) || 1) + 1}`)}
                className="w-full bg-purple-600 text-white py-3 rounded-2xl font-semibold hover:bg-purple-700 transition-colors"
              >
                الانتقال إلى الدرس التالي
              </button>
              <button
                onClick={() => navigate('/home')}
                className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-2xl font-semibold hover:bg-gray-50 transition-colors"
              >
                العودة إلى الصفحة الرئيسية
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
