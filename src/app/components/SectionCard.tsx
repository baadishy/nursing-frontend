import { ReactNode } from "react";

interface SectionCardProps {
  icon: ReactNode;
  title: string;
  bgColor: string;
  badge?: string;
  onClick?: () => void;
}

export function SectionCard({ icon, title, bgColor, badge, onClick }: SectionCardProps) {
  return (
    <div
      onClick={onClick}
      className="relative bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer p-8 flex flex-col items-center justify-center gap-4 min-h-[160px]"
    >
      {badge && (
        <div className="absolute top-4 right-4 bg-gray-300 text-gray-600 text-xs px-3 py-1 rounded-full">
          {badge}
        </div>
      )}
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center ${bgColor}`}
      >
        {icon}
      </div>
      <h3 className="text-gray-800 font-semibold text-center">{title}</h3>
    </div>
  );
}
