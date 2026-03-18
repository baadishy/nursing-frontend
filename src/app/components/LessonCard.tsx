import { ChevronLeft } from 'lucide-react';
import type { ReactNode } from 'react';

interface LessonCardProps {
  lessonNumber: number;
  title: string;
  objectives: number;
  customSubtitle?: string;
  isSpecial?: boolean;
  specialIcon?: ReactNode;
  specialColor?: string;
  onClick?: () => void;
}

export function LessonCard({
  lessonNumber,
  title,
  objectives,
  customSubtitle,
  isSpecial = false,
  specialIcon,
  specialColor,
  onClick,
}: LessonCardProps) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-md overflow-hidden transition-all hover:shadow-lg cursor-pointer ${
        isSpecial ? 'border-2 border-purple-200' : ''
      }`}
    >
      <div className="flex items-center gap-4 p-6">
        {/* Left chevron */}
        <ChevronLeft className="w-5 h-5 text-gray-400 flex-shrink-0" />
        
        {/* Content */}
        <div className="flex-1 text-right">
          <h3 className="font-bold text-gray-900 mb-1">
            {title}
          </h3>
          <p className="text-sm text-gray-500">
            {customSubtitle || `${objectives} أهداف تعليمية`}
          </p>
        </div>
        
        {/* Numbered circle or special icon */}
        {isSpecial && specialIcon ? (
          <div 
            className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: specialColor }}
          >
            <div className="text-white">
              {specialIcon}
            </div>
          </div>
        ) : (
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-xl">
              {lessonNumber}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
