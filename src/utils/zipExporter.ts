import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { PortfolioData } from '@/types/portfolio';
import { generateHTML, generateCSS } from './templateGenerator';

export async function exportPortfolio(data: PortfolioData): Promise<void> {
  const zip = new JSZip();

  // Generar contenido HTML y CSS
  const htmlContent = generateHTML(data);
  const cssContent = generateCSS();

  // Agregar archivos principales
  zip.file('index.html', htmlContent);
  zip.file('styles.css', cssContent);

  // Crear carpeta de assets
  const assetsFolder = zip.folder('assets');
  
  // Agregar foto de perfil si existe
  if (data.personalInfo.photo) {
    const photoArrayBuffer = await fileToArrayBuffer(data.personalInfo.photo);
    assetsFolder?.file('profile.jpg', photoArrayBuffer);
  }

  // Crear carpeta de proyectos y agregar archivos
  const projectsFolder = zip.folder('projects');
  
  for (const project of data.projects) {
    if (project.file) {
      const fileArrayBuffer = await fileToArrayBuffer(project.file);
      projectsFolder?.file(project.file.name, fileArrayBuffer);
    }
  }

  // Generar y descargar el ZIP
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const fileName = `${data.personalInfo.fullName.replace(/\s+/g, '_')}_Portfolio.zip`;
  saveAs(zipBlob, fileName);
}

function fileToArrayBuffer(file: File): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result instanceof ArrayBuffer) {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file as ArrayBuffer'));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file);
  });
}
