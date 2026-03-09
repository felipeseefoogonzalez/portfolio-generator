'use client';

import { useState } from 'react';
import { PortfolioData } from '@/types/portfolio';
import PersonalInfoForm from './PersonalInfoForm';
import ProfessionalSummary from './ProfessionalSummary';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import SkillsForm from './SkillsForm';
import PortfolioForm from './PortfolioForm';
import { exportPortfolio } from '@/utils/zipExporter';
import { Download, FileText, User, Briefcase, GraduationCap, Zap, FolderOpen } from 'lucide-react';

const initialData: PortfolioData = {
  personalInfo: {
    fullName: '',
    professionalTitle: '',
    photo: null,
    phone: '',
    email: '',
    address: '',
    linkedin: ''
  },
  professionalSummary: '',
  experience: [],
  education: [],
  skills: [],
  projects: []
};

export default function PortfolioDashboard() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(initialData);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    // Validación básica
    if (!portfolioData.personalInfo.fullName || !portfolioData.personalInfo.email) {
      alert('Por favor completa al menos tu nombre y email antes de exportar.');
      return;
    }

    setIsExporting(true);
    try {
      await exportPortfolio(portfolioData);
      alert('¡Portafolio exportado exitosamente!');
    } catch (error) {
      console.error('Error exporting portfolio:', error);
      alert('Hubo un error al exportar el portafolio. Por favor intenta nuevamente.');
    } finally {
      setIsExporting(false);
    }
  };

  const updatePersonalInfo = (personalInfo: PortfolioData['personalInfo']) => {
    setPortfolioData(prev => ({ ...prev, personalInfo }));
  };

  const updateSummary = (summary: string) => {
    setPortfolioData(prev => ({ ...prev, professionalSummary: summary }));
  };

  const updateExperience = (experience: PortfolioData['experience']) => {
    setPortfolioData(prev => ({ ...prev, experience }));
  };

  const updateEducation = (education: PortfolioData['education']) => {
    setPortfolioData(prev => ({ ...prev, education }));
  };

  const updateSkills = (skills: PortfolioData['skills']) => {
    setPortfolioData(prev => ({ ...prev, skills }));
  };

  const updateProjects = (projects: PortfolioData['projects']) => {
    setPortfolioData(prev => ({ ...prev, projects }));
  };

  const sections = [
    {
      id: 'personal',
      title: 'Información Personal',
      icon: User,
      completed: !!portfolioData.personalInfo.fullName && !!portfolioData.personalInfo.email
    },
    {
      id: 'summary',
      title: 'Resumen Profesional',
      icon: FileText,
      completed: !!portfolioData.professionalSummary
    },
    {
      id: 'experience',
      title: 'Experiencia Profesional',
      icon: Briefcase,
      completed: portfolioData.experience.length > 0
    },
    {
      id: 'education',
      title: 'Educación',
      icon: GraduationCap,
      completed: portfolioData.education.length > 0
    },
    {
      id: 'skills',
      title: 'Habilidades',
      icon: Zap,
      completed: portfolioData.skills.length > 0
    },
    {
      id: 'portfolio',
      title: 'Portafolio de Proyectos',
      icon: FolderOpen,
      completed: portfolioData.projects.length > 0
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const completedSections = sections.filter(s => s.completed).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Generador de Portafolio Profesional</h1>
              <p className="text-sm text-gray-600 mt-1">
                Crea tu portafolio web profesional para ingeniería y calidad
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Progreso</p>
                <p className="text-lg font-semibold text-blue-600">
                  {completedSections}/{sections.length} secciones
                </p>
              </div>
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md"
              >
                <Download className="w-5 h-5" />
                {isExporting ? 'Exportando...' : 'Exportar Portafolio Web'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar de navegación */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Secciones</h2>
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className="w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Icon className={`w-4 h-4 ${section.completed ? 'text-green-600' : 'text-gray-400'}`} />
                      <span className={`text-sm ${section.completed ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
                        {section.title}
                      </span>
                      {section.completed && (
                        <span className="ml-auto text-green-600 text-xs">✓</span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="lg:col-span-3 space-y-6">
            <div id="personal">
              <PersonalInfoForm
                data={portfolioData.personalInfo}
                onChange={updatePersonalInfo}
              />
            </div>

            <div id="summary">
              <ProfessionalSummary
                summary={portfolioData.professionalSummary}
                onChange={updateSummary}
              />
            </div>

            <div id="experience">
              <ExperienceForm
                experience={portfolioData.experience}
                onChange={updateExperience}
              />
            </div>

            <div id="education">
              <EducationForm
                education={portfolioData.education}
                onChange={updateEducation}
              />
            </div>

            <div id="skills">
              <SkillsForm
                skills={portfolioData.skills}
                onChange={updateSkills}
              />
            </div>

            <div id="portfolio">
              <PortfolioForm
                projects={portfolioData.projects}
                onChange={updateProjects}
              />
            </div>

            {/* Botón flotante de exportación */}
            <div className="flex justify-center py-8">
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center gap-3 px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg text-lg font-semibold"
              >
                <Download className="w-6 h-6" />
                {isExporting ? 'Exportando...' : 'Exportar Portafolio Web'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
