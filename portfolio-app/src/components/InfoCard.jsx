import React from "react";
import { ExternalLink } from "lucide-react";

const InfoCard = ({ title, description, linkText }) => (
  <div className="p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow bg-white flex flex-col justify-between">
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <ExternalLink className="w-4 h-4 text-gray-400" />
    </div>
    <p className="text-sm text-gray-600 mb-6 flex-grow">{description}</p>
    <a
      href="#"
      className="text-indigo-600 text-sm font-medium hover:text-indigo-700 transition-colors"
    >
      {linkText} &rarr;
    </a>
  </div>
);

export default InfoCard;
