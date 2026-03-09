import { PortfolioData } from '@/types/portfolio';

export function generateHTML(data: PortfolioData): string {
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const [year, month] = dateString.split('-');
    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const photoSrc = data.personalInfo.photo ? './assets/profile.jpg' : '';

  return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personalInfo.fullName} - Portafolio Profesional</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="./styles.css">
</head>
<body>
    <div class="container">
        <!-- Columna Izquierda -->
        <div class="left-column">
            <!-- Foto y Información Personal -->
            <div class="profile-section">
                ${photoSrc ? `<img src="${photoSrc}" alt="${data.personalInfo.fullName}" class="profile-photo">` : ''}
                <h1 class="name">${data.personalInfo.fullName}</h1>
                <p class="title">${data.personalInfo.professionalTitle}</p>
                
                <div class="contact-info">
                    ${data.personalInfo.phone ? `<p><strong>Teléfono:</strong> ${data.personalInfo.phone}</p>` : ''}
                    ${data.personalInfo.email ? `<p><strong>Email:</strong> ${data.personalInfo.email}</p>` : ''}
                    ${data.personalInfo.address ? `<p><strong>Dirección:</strong> ${data.personalInfo.address}</p>` : ''}
                    ${data.personalInfo.linkedin ? `<p><strong>LinkedIn:</strong> ${data.personalInfo.linkedin}</p>` : ''}
                </div>
            </div>

            <!-- Resumen Profesional -->
            ${data.professionalSummary ? `
            <div class="section">
                <h2 class="section-title">Resumen Profesional</h2>
                <p class="summary">${data.professionalSummary}</p>
            </div>
            ` : ''}

            <!-- Experiencia Profesional -->
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Experiencia Profesional</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <h3 class="position">${exp.position}</h3>
                        <p class="company">${exp.company} | ${exp.location}</p>
                        <p class="date">${formatDate(exp.startDate)} - ${exp.endDate ? formatDate(exp.endDate) : 'Presente'}</p>
                        ${exp.responsibilities.filter(r => r.trim()).length > 0 ? `
                            <ul class="responsibilities">
                                ${exp.responsibilities.filter(r => r.trim()).map(resp => `<li>${resp}</li>`).join('')}
                            </ul>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
            ` : ''}

            <!-- Educación -->
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Educación</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <h3 class="degree">${edu.degree}</h3>
                        <p class="university">${edu.university}</p>
                        <p class="date">${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}</p>
                    </div>
                `).join('')}
            </div>
            ` : ''}

            <!-- Habilidades -->
            ${data.skills.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Habilidades</h2>
                <div class="skills">
                    ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            ` : ''}
        </div>

        <!-- Columna Derecha -->
        <div class="right-column">
            <div class="portfolio-header">
                <h2 class="portfolio-title">Portafolio de Proyectos</h2>
                <p class="portfolio-subtitle">Proyectos destacados</p>
            </div>

            ${data.projects.length > 0 ? `
                <div class="projects-grid">
                    ${data.projects.map(project => `
                        <div class="project-card">
                            <div class="project-type">${project.projectType}</div>
                            <h3 class="project-name">${project.name}</h3>
                            <p class="project-description">${project.description}</p>
                            ${project.file ? `
                                <a href="./projects/${project.file.name}" download class="project-download">
                                    Descargar archivo
                                </a>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : `
                <div class="empty-portfolio">
                    <p>No hay proyectos disponibles en el portafolio.</p>
                </div>
            `}
        </div>
    </div>
</body>
</html>`;
}

export function generateCSS(): string {
  return `/* Reset y estilos base */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    color: #333;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
    min-height: 100vh;
    position: relative;
}

body::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
}

.container {
    max-width: 1400px;
    margin: 40px auto;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 24px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    position: relative;
    z-index: 1;
    min-height: calc(100vh - 80px);
}

/* Columna Izquierda */
.left-column {
    padding: 50px 40px 50px 50px;
    border-right: 1px solid rgba(0, 0, 0, 0.08);
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.9) 100%);
    position: relative;
}

.left-column::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2, #f093fb);
}

.profile-section {
    text-align: center;
    margin-bottom: 50px;
    position: relative;
}

.profile-photo {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 25px;
    border: 6px solid white;
    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.profile-photo:hover {
    transform: scale(1.05);
    box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
}

.name {
    font-size: 2.8rem;
    font-weight: 800;
    color: #1a202c;
    margin-bottom: 12px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -0.5px;
}

.title {
    font-size: 1.4rem;
    color: #64748b;
    margin-bottom: 25px;
    font-weight: 500;
    position: relative;
    padding-bottom: 15px;
}

.title::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    border-radius: 2px;
}

.contact-info {
    text-align: left;
    background: white;
    padding: 25px;
    border-radius: 16px;
    margin-top: 25px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(102, 126, 234, 0.1);
}

.contact-info p {
    margin-bottom: 12px;
    font-size: 0.95rem;
    display: flex;
    align-items: center;
    gap: 10px;
}

.contact-info strong {
    color: #475569;
    font-weight: 600;
    min-width: 80px;
}

/* Secciones */
.section {
    margin-bottom: 45px;
}

.section-title {
    font-size: 1.6rem;
    font-weight: 700;
    color: #1a202c;
    margin-bottom: 25px;
    padding-bottom: 12px;
    border-bottom: 2px solid transparent;
    background: linear-gradient(90deg, #667eea, #764ba2) bottom/100% 2px no-repeat;
    position: relative;
    padding-left: 15px;
}

.section-title::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 4px;
    height: 24px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    border-radius: 2px;
}

.summary {
    color: #475569;
    line-height: 1.8;
    font-size: 1rem;
    text-align: justify;
    background: rgba(102, 126, 234, 0.05);
    padding: 20px;
    border-radius: 12px;
    border-left: 4px solid #667eea;
}

/* Experiencia */
.experience-item {
    margin-bottom: 30px;
    padding: 25px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
    border: 1px solid rgba(102, 126, 234, 0.08);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.experience-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(102, 126, 234, 0.15);
}

.experience-item:last-child {
    margin-bottom: 0;
}

.position {
    font-size: 1.3rem;
    font-weight: 700;
    color: #1a202c;
    margin-bottom: 8px;
}

.company {
    color: #667eea;
    font-weight: 600;
    margin-bottom: 5px;
    font-size: 1rem;
}

.date {
    color: #94a3b8;
    font-size: 0.9rem;
    margin-bottom: 15px;
    font-weight: 500;
}

.responsibilities {
    list-style: none;
    padding-left: 0;
}

.responsibilities li {
    position: relative;
    padding-left: 25px;
    margin-bottom: 10px;
    color: #475569;
    font-size: 0.95rem;
    line-height: 1.6;
}

.responsibilities li:before {
    content: "▸";
    position: absolute;
    left: 0;
    color: #667eea;
    font-weight: bold;
    font-size: 1.2rem;
}

/* Educación */
.education-item {
    margin-bottom: 25px;
    padding: 20px;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05));
    border-radius: 12px;
    border-left: 4px solid #764ba2;
}

.degree {
    font-size: 1.2rem;
    font-weight: 700;
    color: #1a202c;
    margin-bottom: 8px;
}

.university {
    color: #667eea;
    font-weight: 600;
    margin-bottom: 5px;
}

/* Habilidades */
.skills {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.skill-tag {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    padding: 8px 16px;
    border-radius: 25px;
    font-size: 0.85rem;
    font-weight: 600;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.skill-tag:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

/* Columna Derecha */
.right-column {
    padding: 50px 50px 50px 40px;
    background: white;
    position: relative;
}

.portfolio-header {
    text-align: center;
    margin-bottom: 50px;
    padding: 40px 30px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
    border-radius: 20px;
    color: white;
    position: relative;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(102, 126, 234, 0.3);
}

.portfolio-header::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    animation: float 15s infinite ease-in-out;
}

@keyframes float {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    50% { transform: translate(-30px, -30px) rotate(180deg); }
}

.portfolio-title {
    font-size: 2.2rem;
    font-weight: 800;
    margin-bottom: 12px;
    position: relative;
    z-index: 1;
}

.portfolio-subtitle {
    font-size: 1.1rem;
    opacity: 0.95;
    position: relative;
    z-index: 1;
    font-weight: 500;
}

/* Proyectos */
.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 30px;
}

.project-card {
    background: white;
    border: 1px solid rgba(102, 126, 234, 0.15);
    border-radius: 20px;
    padding: 30px;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    position: relative;
    overflow: hidden;
}

.project-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2, #f093fb);
    transform: scaleX(0);
    transition: transform 0.4s ease;
}

.project-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 15px 40px rgba(102, 126, 234, 0.2);
    border-color: #667eea;
}

.project-card:hover::before {
    transform: scaleX(1);
}

.project-type {
    display: inline-block;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 700;
    margin-bottom: 15px;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.project-name {
    font-size: 1.3rem;
    font-weight: 700;
    color: #1a202c;
    margin-bottom: 12px;
    line-height: 1.3;
}

.project-description {
    color: #64748b;
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 20px;
    min-height: 70px;
}

.project-download {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
    padding: 12px 20px;
    border-radius: 12px;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
}

.project-download:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
}

.project-download:before {
    content: "⬇";
    font-weight: bold;
    font-size: 1rem;
}

.empty-portfolio {
    text-align: center;
    padding: 80px 20px;
    color: #94a3b8;
    font-size: 1.2rem;
    background: rgba(102, 126, 234, 0.05);
    border-radius: 20px;
    border: 2px dashed rgba(102, 126, 234, 0.2);
}

/* Responsive */
@media (max-width: 1024px) {
    .container {
        grid-template-columns: 1fr;
        gap: 0;
        margin: 20px auto;
        border-radius: 16px;
    }
    
    .left-column {
        padding: 40px 30px;
        border-right: none;
        border-bottom: 1px solid rgba(0, 0, 0, 0.08);
    }
    
    .right-column {
        padding: 40px 30px;
    }
    
    .projects-grid {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    }
    
    .name {
        font-size: 2.4rem;
    }
}

@media (max-width: 640px) {
    .container {
        margin: 10px;
        border-radius: 12px;
    }
    
    .left-column, .right-column {
        padding: 30px 20px;
    }
    
    .name {
        font-size: 2rem;
    }
    
    .title {
        font-size: 1.2rem;
    }
    
    .portfolio-title {
        font-size: 1.8rem;
    }
    
    .projects-grid {
        grid-template-columns: 1fr;
    }
    
    .profile-photo {
        width: 160px;
        height: 160px;
    }
}

/* Print styles */
@media print {
    body {
        background: white;
    }
    
    .container {
        max-width: 100%;
        box-shadow: none;
        border: none;
        margin: 0;
        border-radius: 0;
        display: block;
    }
    
    .left-column, .right-column {
        border: none;
        padding: 20px;
    }
    
    .project-card {
        break-inside: avoid;
        box-shadow: none;
        border: 1px solid #ddd;
        margin-bottom: 20px;
    }
    
    .portfolio-header {
        background: #f8f9fa !important;
        color: #333 !important;
    }
}`;
}
