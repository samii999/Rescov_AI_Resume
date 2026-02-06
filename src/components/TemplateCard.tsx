// src/components/TemplateCard.tsx
import React from "react";

interface TemplateCardProps {
  templateId: number;
  templateName: string;
  previewColor?: string; // optional color for preview card
  onSelect: (id: number) => void;
  selected: boolean;
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  templateId,
  templateName,
  previewColor = "blue",
  onSelect,
  selected,
}) => {
  return (
    <div
      className={`w-full sm:w-1/2 lg:w-1/3 p-4 cursor-pointer transition transform hover:scale-105 ${
        selected ? "ring-4 ring-blue-500" : "ring-1 ring-gray-300"
      } rounded-xl`}
      onClick={() => onSelect(templateId)}
    >
      {/* Preview Box */}
      <div
        className={`h-64 rounded-xl shadow-lg flex flex-col justify-center items-center bg-${previewColor}-100`}
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{templateName}</h3>

        {/* Template Preview Lines */}
        <div className="w-3/4 space-y-2">
          <div className="h-2 bg-gray-400 rounded w-full"></div>
          <div className="h-2 bg-gray-400 rounded w-5/6"></div>
          <div className="h-2 bg-gray-400 rounded w-4/6"></div>
          <div className="h-2 bg-gray-400 rounded w-3/6"></div>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;
