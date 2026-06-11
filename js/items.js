// Portfolio Items Data - RE4 Briefcase Edition
export const ITEMS = {
  projects: [
    {
      id: 'macrodev',
      name: 'MacroDev',
      type: 'Herramienta · Node.js + Electron',
      desc: 'Panel de control local para gestionar proyectos Node/React/Vite desde el smartphone. Arquitectura cliente-servidor sobre WiFi local, con extensión para VS Code que controla terminales integradas.',
      tags: ['Node.js', 'Express', 'Electron', 'VS Code API', 'WiFi LAN', 'QR'],
      cols: 4, rows: 3,
      col: 0, row: 0,
      color: '#1a3a1a',
      stroke: '#2d6b2d',
      links: [
        { label: 'Ver repo', url: 'https://github.com/Zireuz/macroweb', primary: true },
        { label: 'Landing page', url: 'https://zireuz.github.io/macrodev-landing/' }
      ],
      icon: `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#2d6b2d" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/><path d="M7 8l3 3-3 3"/><line x1="11" y1="11" x2="15" y2="11"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2d6b2d" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/><path d="M7 8l3 3-3 3"/><line x1="11" y1="11" x2="15" y2="11"/></svg>`
    },
    {
      id: 'macrodev-ext',
      name: 'MacroDev Terminal',
      type: 'Extensión VS Code',
      desc: 'Extensión que expone un servidor HTTP interno en VS Code (:4001) para que MacroDev controle terminales integradas de forma remota.',
      tags: ['VS Code API', 'Extension', 'HTTP', 'Node.js'],
      cols: 2, rows: 2,
      col: 4, row: 0,
      color: '#1a1a3a',
      stroke: '#4a4ab8',
      links: [
        { label: 'Ver repo', url: 'https://github.com/Zireuz/macrodev-terminal', primary: true }
      ],
      icon: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#6060c8" stroke-width="1.5"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#6060c8" stroke-width="1.5"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`
    },
    {
      id: 'carrito',
      name: 'Carrito React',
      type: 'E-commerce · React + Express',
      desc: 'App de e-commerce con carrito de compras en React, backend Node/Express y pasarela de pago con MercadoPago Checkout Pro. Enfocado en el mercado colombiano.',
      tags: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'MercadoPago'],
      cols: 3, rows: 2,
      col: 6, row: 0,
      color: '#2a1a08',
      stroke: '#c8a84b',
      links: [
        { label: 'Ver repo', url: 'https://github.com/Zireuz/carrito-react', primary: true }
      ],
      icon: `<svg width="44" height="38" viewBox="0 0 24 24" fill="none" stroke="#c8a84b" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#c8a84b" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`
    },
    {
      id: 'macrodev-landing',
      name: 'MacroDev Landing',
      type: 'Landing Page · HTML/CSS/JS',
      desc: 'Página de presentación pública de MacroDev. Mobile-first, desplegada en GitHub Pages con CI/CD automático.',
      tags: ['HTML', 'CSS', 'JS', 'GitHub Pages', 'GitHub Actions'],
      cols: 2, rows: 2,
      col: 0, row: 3,
      color: '#1f1205',
      stroke: '#8a5020',
      links: [
        { label: 'Ver repo', url: 'https://github.com/Zireuz/macrodev-landing', primary: true },
        { label: 'Abrir sitio', url: 'https://zireuz.github.io/macrodev-landing/' }
      ],
      icon: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#c87030" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#c87030" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`
    }
  ],

  skills: [
    {
      id: 'react',
      name: 'React.js',
      type: 'Framework Frontend',
      desc: 'Componentes, hooks, estado global, React Router, Vite. Principal framework de trabajo en todos los proyectos.',
      tags: ['JSX', 'Hooks', 'Vite', 'React Router', 'Context'],
      cols: 2, rows: 2, col: 0, row: 0,
      color: '#0a2030', stroke: '#0ea5d6',
      links: [],
      icon: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#0ea5d6" stroke-width="1.5"><circle cx="12" cy="12" r="3" fill="#0ea5d6"/><ellipse cx="12" cy="12" rx="8" ry="3"/><ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(120 12 12)"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0ea5d6" stroke-width="1.5"><circle cx="12" cy="12" r="4" fill="#0ea5d6"/><ellipse cx="12" cy="12" rx="10" ry="3.5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(120 12 12)"/></svg>`
    },
    {
      id: 'node',
      name: 'Node.js',
      type: 'Backend Runtime',
      desc: 'Express, REST APIs, middleware, variables de entorno, Nodemon. Base del backend en todos los proyectos.',
      tags: ['Express', 'REST', 'Nodemon', 'npm', 'env'],
      cols: 2, rows: 2, col: 2, row: 0,
      color: '#0a2a0a', stroke: '#44aa44',
      links: [],
      icon: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#44aa44" stroke-width="1.5"><polygon points="12 2 2 7 2 17 12 22 22 17 22 7"/><line x1="12" y1="22" x2="12" y2="12"/><polyline points="22 7 12 12 2 7"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#44aa44" stroke-width="1.5"><polygon points="12 2 2 7 2 17 12 22 22 17 22 7"/><line x1="12" y1="22" x2="12" y2="12"/><polyline points="22 7 12 12 2 7"/></svg>`
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      type: 'Base de datos',
      desc: 'MongoDB Atlas, Mongoose, modelos, conexiones SRV. Usado en el proyecto carrito-react para persistencia.',
      tags: ['MongoDB Atlas', 'Mongoose', 'NoSQL', 'SRV'],
      cols: 2, rows: 1, col: 4, row: 0,
      color: '#0a200a', stroke: '#3a8a3a',
      links: [],
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3a8a3a" stroke-width="1.5"><path d="M12 2C8 2 5 6 5 10c0 5.25 7 12 7 12s7-6.75 7-12c0-4-3-8-7-8z"/><circle cx="12" cy="10" r="2"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#3a8a3a" stroke-width="1.5"><path d="M12 2C8 2 5 6 5 10c0 5.25 7 12 7 12s7-6.75 7-12c0-4-3-8-7-8z"/><circle cx="12" cy="10" r="2"/></svg>`
    },
    {
      id: 'vite',
      name: 'Vite',
      type: 'Bundler / Build Tool',
      desc: 'Servidor de desarrollo ultrarrápido, HMR, build optimizado. Usado en todos los proyectos React.',
      tags: ['HMR', 'ESM', 'Build', 'Dev Server'],
      cols: 2, rows: 1, col: 6, row: 0,
      color: '#1a0a20', stroke: '#9050e0',
      links: [],
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9050e0" stroke-width="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9050e0" stroke-width="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      type: 'Framework CSS',
      desc: 'Utility-first CSS, diseño responsivo, dark mode, componentes de UI rápidos sin salir del HTML.',
      tags: ['Utility-first', 'Responsive', 'Dark mode', 'Clases'],
      cols: 2, rows: 2, col: 8, row: 0,
      color: '#0a1a25', stroke: '#38bdf8',
      links: [],
      icon: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.5"><path d="M12 6C9.6 6 8.1 7.2 7.5 9.6c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.173.667 1.715 1.215C13.25 10.48 14.32 11.6 16.5 11.6c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.173-.667-1.715-1.215C15.25 7.12 14.18 6 12 6zm-4.5 6C5.1 12 3.6 13.2 3 15.6c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.173.667 1.715 1.215C8.75 16.48 9.82 17.6 12 17.6c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.173-.667-1.715-1.215C10.75 13.12 9.68 12 7.5 12z"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.5"><path d="M12 6C9.6 6 8.1 7.2 7.5 9.6c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.173.667 1.715 1.215C13.25 10.48 14.32 11.6 16.5 11.6c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.173-.667-1.715-1.215C15.25 7.12 14.18 6 12 6zm-4.5 6C5.1 12 3.6 13.2 3 15.6c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.173.667 1.715 1.215C8.75 16.48 9.82 17.6 12 17.6c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.173-.667-1.715-1.215C10.75 13.12 9.68 12 7.5 12z"/></svg>`
    },
    {
      id: 'git',
      name: 'Git / GitHub',
      type: 'Control de versiones',
      desc: 'Commits convencionales, ramas, pull requests, GitHub Pages, GitHub Actions para CI/CD.',
      tags: ['Commits', 'Ramas', 'GitHub Pages', 'Actions'],
      cols: 2, rows: 2, col: 4, row: 1,
      color: '#20100a', stroke: '#e05028',
      links: [{ label: 'Ver perfil', url: 'https://github.com/Zireuz/', primary: true }],
      icon: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#e05028" stroke-width="1.5"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6"/><path d="M9 6h4a5 5 0 0 1 5 5v4"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#e05028" stroke-width="1.5"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6"/><path d="M9 6h4a5 5 0 0 1 5 5v4"/></svg>`
    },
    {
      id: 'pedagogy',
      name: 'Normalista Superior',
      type: 'Formación pedagógica',
      desc: 'Equivalente a tecnólogo en pedagogía y educación. Habilidades en comunicación, didáctica y diseño de experiencias de aprendizaje. Potencia la documentación técnica y la enseñanza.',
      tags: ['Pedagogía', 'Didáctica', 'Docencia', 'Colombia'],
      cols: 2, rows: 2, col: 6, row: 2,
      color: '#1a0a00', stroke: '#d48020',
      links: [],
      icon: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#d48020" stroke-width="1.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#d48020" stroke-width="1.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`
    }
  ],

  contact: [
    {
      id: 'github-contact',
      name: 'GitHub',
      type: 'github.com/Zireuz',
      desc: 'Repositorios de proyectos: MacroDev, carrito-react, macrodev-landing y más. Commits en español con convención conventional commits.',
      tags: ['Código fuente', 'Proyectos', 'Open source'],
      cols: 3, rows: 2, col: 0, row: 0,
      color: '#0d0d0d', stroke: '#aaaaaa',
      links: [{ label: 'Abrir GitHub', url: 'https://github.com/Zireuz/', primary: true }],
      icon: `<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#aaaaaa" stroke-width="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#aaaaaa" stroke-width="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`
    },
    {
      id: 'location',
      name: 'Ubicación',
      type: 'Roldanillo, Valle del Cauca',
      desc: 'Colombia. Disponible para trabajo remoto. Zona horaria UTC-5.',
      tags: ['Colombia', 'Remoto', 'UTC-5'],
      cols: 2, rows: 2, col: 3, row: 0,
      color: '#0a1a0a', stroke: '#3a8a3a',
      links: [],
      icon: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#3a8a3a" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
      previewIcon: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#3a8a3a" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`
    }
  ]
};
