'use client';

import { FileText } from 'lucide-react';

interface ProfessionalSummaryProps {
  summary: string;
  onChange: (summary: string) => void;
}

export default function ProfessionalSummary({ summary, onChange }: ProfessionalSummaryProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <FileText className="w-6 h-6" />
        Resumen Profesional
      </h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Describe tu perfil profesional
        </label>
        <textarea
          value={summary}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Ingeniero de Calidad con más de 5 años de experiencia en la implementación de sistemas de gestión de calidad, análisis estadístico de procesos y mejora continua. Especializado en SPC, MSA, PFMEA y herramientas de Lean Manufacturing..."
        />
        <p className="text-sm text-gray-500 mt-2">
          {summary.length}/500 caracteres
        </p>
      </div>
    </div>
  );
}
