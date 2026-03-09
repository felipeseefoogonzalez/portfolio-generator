'use client';

import { Zap, Plus, Trash2 } from 'lucide-react';

interface SkillsFormProps {
  skills: string[];
  onChange: (skills: string[]) => void;
}

const commonSkills = [
  'SPC',
  'MSA',
  'PFMEA',
  'DOE',
  'Root Cause Analysis',
  'GMP',
  'Data Analysis',
  'Lean Manufacturing',
  'Six Sigma',
  'CAPA',
  'Control Plans',
  'Statistical Analysis',
  'Quality Management Systems',
  'ISO 9001',
  'Process Validation',
  'Risk Assessment'
];

export default function SkillsForm({ skills, onChange }: SkillsFormProps) {
  const addSkill = (skill: string) => {
    if (skill && !skills.includes(skill)) {
      onChange([...skills, skill]);
    }
  };

  const removeSkill = (index: number) => {
    onChange(skills.filter((_, i) => i !== index));
  };

  const addCustomSkill = () => {
    const input = document.getElementById('custom-skill') as HTMLInputElement;
    const skill = input?.value.trim();
    if (skill) {
      addSkill(skill);
      if (input) input.value = '';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <Zap className="w-6 h-6" />
        Habilidades
      </h2>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Habilidades comunes (haz clic para agregar)
        </label>
        <div className="flex flex-wrap gap-2">
          {commonSkills.map((skill) => (
            <button
              key={skill}
              onClick={() => addSkill(skill)}
              disabled={skills.includes(skill)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                skills.includes(skill)
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Agregar habilidad personalizada
        </label>
        <div className="flex gap-2">
          <input
            id="custom-skill"
            type="text"
            placeholder="Escribe una habilidad..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyPress={(e) => e.key === 'Enter' && addCustomSkill()}
          />
          <button
            onClick={addCustomSkill}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Tus habilidades ({skills.length})
        </label>
        {skills.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No hay habilidades agregadas. Selecciona de las habilidades comunes o agrega habilidades personalizadas.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full"
              >
                <span>{skill}</span>
                <button
                  onClick={() => removeSkill(index)}
                  className="text-green-600 hover:text-green-800 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
