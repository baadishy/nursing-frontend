import { ChevronUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';

interface CollapsibleSectionProps {
  title: string;
  icon: ReactNode;
  iconBgColor: string;
  children: ReactNode;
  defaultOpen?: boolean;
  backgroundColor?: string;
}

export function CollapsibleSection({
  title,
  icon,
  iconBgColor,
  children,
  defaultOpen = false,
  backgroundColor = 'bg-white',
}: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`${backgroundColor} rounded-2xl shadow-md overflow-hidden`}>
      {/* Header - Always Visible */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div
          className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
        >
          <ChevronUp
            className={`w-5 h-5 text-gray-600 transition-transform ${
              isOpen ? '' : 'rotate-180'
            }`}
          />
        </div>

        <div className="flex items-center gap-3">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center ${iconBgColor}`}
          >
            {icon}
          </div>
        </div>
      </button>

      {/* Content - Collapsible */}
      {isOpen && (
        <div className="px-5 pb-5 pt-2 text-right">
          {children}
        </div>
      )}
    </div>
  );
}
