'use client';

import { Experience } from '@/types/portfolio';
import { Briefcase, Plus, Trash2, Calendar } from 'lucide-react';

interface ExperienceFormProps {
  experience: Experience[];
  onChange: (experience: Experience[]) => void;
}

export default function ExperienceForm({ experience, onChange }: ExperienceFormProps) {
  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      responsibilities: ['']
    };
    onChange([...experience, newExperience]);
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    onChange(experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const deleteExperience = (id: string) => {
    onChange(experience.filter(exp => exp.id !== id));
  };

  const addResponsibility = (id: string) => {
    const exp = experience.find(e => e.id === id);
    if (exp) {
      updateExperience(id, 'responsibilities', [...exp.responsibilities, '']);
    }
  };

  const updateResponsibility = (id: string, index: number, value: string) => {
    const exp = experience.find(e => e.id === id);
    if (exp) {
      const newResponsibilities = [...exp.responsibilities];
      newResponsibilities[index] = value;
      updateExperience(id, 'responsibilities', newResponsibilities);
    }
  };

  const deleteResponsibility = (id: string, index: number) => {
    const exp = experience.find(e => e.id === id);
    if (exp && exp.responsibilities.length > 1) {
      const newResponsibilities = exp.responsibilities.filter((_, i) => i !== index);
      updateExperience(id, 'responsibilities', newResponsibilities);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Briefcase className="w-6 h-6" />
          Experiencia Profesional
        </h2>
        <button
          onClick={addExperience}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Agregar Experiencia
        </button>
      </div>

      {experience.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No hay experiencia agregada. Haz clic en "Agregar Experiencia" para comenzar.</p>
      ) : (
        <div className="space-y-6">
          {experience.map((exp, expIndex) => (
            <div key={exp.id} className="border border-gray-200 rounded-lg p-4 relative">
              <button
                onClick={() => deleteExperience(exp.id)}
                className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>

              <h3 className="font-semibold text-lg mb-4 text-gray-800">Experiencia {expIndex + 1}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Puesto</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ingeniero de Calidad"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Empresa XYZ"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad / País</label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ciudad, País"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fecha inicio</label>
                    <input
                      type="month"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fecha fin</label>
                    <input
                      type="month"
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">Responsabilidades</label>
                  <button
                    onClick={() => addResponsibility(exp.id)}
                    className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    Agregar
                  </button>
                </div>
                <div className="space-y-2">
                  {exp.responsibilities.map((responsibility, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={responsibility}
                        onChange={(e) => updateResponsibility(exp.id, index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Describe una responsabilidad..."
                      />
                      {exp.responsibilities.length > 1 && (
                        <button
                          onClick={() => deleteResponsibility(exp.id, index)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
