import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  mision = 'Conectar de forma rápida, segura y confiable a personas que necesitan un servicio con profesionales calificados, usando la tecnología móvil para eliminar barreras de tiempo, ubicación y desinformación, brindando oportunidades de crecimiento a trabajadores locales y soluciones inmediatas a los clientes.';
  vision = 'Ser la plataforma de referencia en Colombia y Latinoamérica para encontrar y contratar servicios profesionales y técnicos, impulsando la economía local y la confianza digital, integrando herramientas de geolocalización, pagos y reputación que mejoren la experiencia para clientes y prestadores.';
  objetivoGeneral = 'Desarrollar una aplicación móvil multiplataforma que conecte clientes con prestadores de servicios locales, permitiendo la búsqueda, contacto y contratación de profesionales de manera sencilla y eficiente.';
  objetivosEspecificos = [
    'Diseñar e implementar una interfaz de usuario intuitiva y responsive que permita a los clientes buscar y filtrar servicios por categoría y ubicación.',
    'Desarrollar un sistema de registro y autenticación diferenciado para clientes y prestadores de servicios.',
    'Implementar la funcionalidad básica de publicación de servicios por parte de los prestadores y solicitud de servicios por parte de los clientes.',
  ];
  metodologia = {
    marco: 'Scrum 4 meses',
    sprints: 'Sprints de 2 semanas',
    gestion: 'Trello/Jira',
    ceremonias: 'Revisión semanal',
  };
  fases = [
    { nombre: 'Fase 1 – Planificación y Diseño', semanas: '1–2', items: [
      'Requerimientos', 'UI/UX (Figma/XD)', 'Arquitectura RN+Node+Mongo', 'Repo GitHub',
    ]},
    { nombre: 'Fase 2 – Backend', semanas: '3–5', items: [
      'Servidor Node/Nest', 'MongoDB Atlas', 'Auth JWT, Servicios, Solicitudes',
    ]},
    { nombre: 'Fase 3 – Frontend Móvil', semanas: '6–9', items: [
      'RN Expo', 'Pantallas clave', 'Axios',
    ]},
    { nombre: 'Fase 4 – Integración y Pruebas', semanas: '10–13', items: [
      'Jest backend', 'RNTL frontend', 'Flujos clave OK',
    ]},
    { nombre: 'Fase 5 – Documentación y Entrega', semanas: '14–16', items: [
      'Manual PDF', 'Swagger', 'Demo final',
    ]},
  ];

  getRoot() {
    return {
      app: 'DeUna',
      endpoints: [
        '/api/info/mision',
        '/api/info/vision',
        '/api/info/objetivo-general',
        '/api/info/objetivos-especificos',
        '/api/plan/metodologia',
        '/api/plan/fases',
      ],
    };
  }
  getMision() { return { mision: this.mision }; }
  getVision() { return { vision: this.vision }; }
  getObjetivoGeneral() { return { objetivoGeneral: this.objetivoGeneral }; }
  getObjetivosEspecificos() { return { objetivosEspecificos: this.objetivosEspecificos }; }
  getMetodologia() { return { metodologia: this.metodologia }; }
  getFases() { return { fases: this.fases }; }
}
