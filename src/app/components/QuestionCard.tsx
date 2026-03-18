import { useState } from 'react';

interface QuestionCardProps {
  question: string;
  options: string[];
  correctAnswer?: number;
  onAnswer?: (selectedIndex: number, isCorrect: boolean) => void;
}

export function QuestionCard({
  question,
  options,
  correctAnswer,
  onAnswer,
}: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isChecked, setIsChecked] = useState(false);

  const handleCheck = () => {
    if (selectedOption !== null && correctAnswer !== undefined) {
      const isCorrect = selectedOption === correctAnswer;
      setIsChecked(true);
      onAnswer?.(selectedOption, isCorrect);
    }
  };

  const handleOptionSelect = (index: number) => {
    if (!isChecked) {
      setSelectedOption(index);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">
      {/* Question */}
      <h2 className="text-xl font-semibold text-gray-900 mb-8 text-right leading-relaxed">
        {question}
      </h2>

      {/* Options */}
      <div className="space-y-4 mb-8">
        {options.map((option, index) => (
          <label
            key={index}
            className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all cursor-pointer ${
              selectedOption === index
                ? isChecked
                  ? correctAnswer === index
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : 'border-purple-500 bg-purple-50'
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
            onClick={() => handleOptionSelect(index)}
          >
            <input
              type="radio"
              name="quiz-option"
              checked={selectedOption === index}
              onChange={() => handleOptionSelect(index)}
              disabled={isChecked}
              className="w-5 h-5 text-purple-600 focus:ring-purple-500 cursor-pointer"
            />
            <span className="flex-1 text-right text-gray-800 font-medium">
              {option}
            </span>
          </label>
        ))}
      </div>

      {/* Check Answer Button */}
      <button
        onClick={handleCheck}
        disabled={selectedOption === null || isChecked}
        className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all ${
          selectedOption === null || isChecked
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-purple-500 text-white hover:bg-purple-600'
        }`}
      >
        {isChecked ? 'تم التحقق' : 'تحقق من الإجابة'}
      </button>
    </div>
  );
}
