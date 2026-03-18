import { ChevronLeft } from 'lucide-react';
import type { ReactNode } from 'react';

interface SubjectCardProps {
  chapterNumber: number;
  title: string;
  description: string;
  lessonCount: number;
  color: string;
  icon: ReactNode;
  onClick?: () => void;
}

export function SubjectCard({
  chapterNumber,
  title,
  description,
  lessonCount,
  color,
  icon,
  onClick,
}: SubjectCardProps) {
  return (
    <div 
      onClick={onClick}
      className="relative bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg cursor-pointer"
    >
      {/* Colored vertical strip on the right */}
      <div 
        className="absolute top-0 right-0 bottom-0 w-1"
        style={{ backgroundColor: color }}
      />
      
      <div className="flex items-center gap-4 p-6 pr-5">
        {/* Left chevron */}
        <ChevronLeft className="w-5 h-5 text-gray-400 flex-shrink-0" />
        
        {/* Content */}
        <div className="flex-1 text-right">
          <div className="text-sm text-gray-500 mb-1">
            الفصل {chapterNumber}
          </div>
          <h3 className="font-bold text-gray-900 mb-2">
            {title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            {description}
          </p>
          <div className="text-sm text-gray-500">
            {lessonCount} دروس
          </div>
        </div>
        
        {/* Colored icon circle */}
        <div 
          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: color }}
        >
          <div className="text-white">
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}
