'use client';

import { Project } from '@/types/portfolio';
import { FolderOpen, Plus, Trash2, Upload, FileText } from 'lucide-react';

interface PortfolioFormProps {
  projects: Project[];
  onChange: (projects: Project[]) => void;
}

const projectTypes: Project['projectType'][] = [
  'SPC',
  'DOE',
  'PFMEA',
  'CAPA',
  'MSA',
  'Root Cause Analysis',
  'GMP',
  'Data Analysis',
  'Other'
];

export default function PortfolioForm({ projects, onChange }: PortfolioFormProps) {
  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: '',
      description: '',
      file: null,
      projectType: 'SPC'
    };
    onChange([...projects, newProject]);
  };

  const updateProject = (id: string, field: keyof Project, value: any) => {
    onChange(projects.map(project => 
      project.id === id ? { ...project, [field]: value } : project
    ));
  };

  const deleteProject = (id: string) => {
    onChange(projects.filter(project => project.id !== id));
  };

  const handleFileChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    updateProject(id, 'file', file);
  };

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return '📄';
      case 'xlsx':
      case 'xls':
        return '📊';
      case 'docx':
      case 'doc':
        return '📝';
      case 'pptx':
      case 'ppt':
        return '📈';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return '🖼️';
      default:
        return '📁';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <FolderOpen className="w-6 h-6" />
          Portafolio Profesional
        </h2>
        <button
          onClick={addProject}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Agregar Proyecto
        </button>
      </div>

      {projects.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No hay proyectos agregados. Haz clic en "Agregar Proyecto" para comenzar.</p>
      ) : (
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div key={project.id} className="border border-gray-200 rounded-lg p-4 relative">
              <button
                onClick={() => deleteProject(project.id)}
                className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>

              <h3 className="font-semibold text-lg mb-4 text-gray-800">Proyecto {index + 1}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del proyecto</label>
                  <input
                    type="text"
                    value={project.name}
                    onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="SPC con X-R Chart"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de proyecto</label>
                  <select
                    value={project.projectType}
                    onChange={(e) => updateProject(project.id, 'projectType', e.target.value as Project['projectType'])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {projectTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción corta</label>
                <textarea
                  value={project.description}
                  onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Análisis de control estadístico de procesos utilizando gráficos X-R para monitorear la variabilidad del proceso..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Archivo del proyecto</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md cursor-pointer hover:bg-gray-200 transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>Seleccionar archivo</span>
                    <input
                      type="file"
                      onChange={(e) => handleFileChange(project.id, e)}
                      className="hidden"
                      accept=".pdf,.xlsx,.xls,.docx,.doc,.pptx,.ppt,.jpg,.jpeg,.png,.gif"
                    />
                  </label>
                  {project.file && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-lg">{getFileIcon(project.file.name)}</span>
                      <span>{project.file.name}</span>
                      <span className="text-gray-400">({(project.file.size / 1024 / 1024).toFixed(2)} MB)</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Formatos permitidos: PDF, Excel, Word, PowerPoint, imágenes
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
