// Zentrale Angaben – alle mit [PLATZHALTER] markierten Werte bitte ersetzen.
export const SITE = {
  lang: 'de',
  locale: 'de_DE',
  name: 'Thorsten Kraus',
  title: 'Thorsten Kraus – Softwarearchitektur & agentisches Coding',
  description:
    'Thorsten Kraus, Softwarearchitekt und Gruppenleiter bei SEW-EURODRIVE in Karlsruhe: Softwarearchitektur, .NET, Cloud und KI-unterstütztes, agentisches Coding. Profil und Blog.',
  jobTitle: 'Gruppenleiter Digital Experience Engineering und Softwarearchitekt',
  shortTitle: 'Gruppenleiter & Softwarearchitekt', // kompakte Variante für Eyebrow und Footer
  employer: { name: 'SEW-EURODRIVE', url: 'https://www.sew-eurodrive.de' },
  city: 'Karlsruhe',
  region: 'Baden-Württemberg',
  country: 'DE',
  location: 'Karlsruhe, Deutschland',
  email: 'ThorstenKraus@gmx.net',
  sameAs: [
    'https://www.linkedin.com/in/thorsten-kraus-9147272a9/',
  ],
  knowsAbout: [
    'Softwarearchitektur',
    '.NET',
    'Angular',
    'Microsoft Azure',
    'Cloud-Architektur',
    'KI-unterstützte Softwareentwicklung',
    'Agentisches Coding',
    'Large Language Models',
  ],
};

export const CERTIFICATES = [
  { name: 'Certified Professional for Software Architecture – Foundation Level (CPSA-F)', issuer: 'iSAQB – International Software Architecture Qualification Board' },
  { name: 'Certified ScrumMaster (CSM)', issuer: 'Scrum Alliance' },
  { name: 'Microsoft Certified: Azure AI Fundamentals (AI-900)', issuer: 'Microsoft' },
  { name: 'Microsoft Certified: Azure Data Fundamentals (DP-900)', issuer: 'Microsoft' },
  { name: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft' },
];

export const NAV = [
  { href: '/', label: 'Start' },
  { href: '/ueber-mich/', label: 'Über mich' },
  { href: '/blog/', label: 'Blog' },
];

// Ladungsfähige Anschrift für Impressum und Datenschutzerklärung
export const ADDRESS = {
  street: 'Maria-Matheis-Straße 3',
  postalCode: '76199',
  city: 'Karlsruhe',
};

// Studium (Quelle: LinkedIn). Zeiträume als YYYY-MM.
export const EDUCATION = [
  { from: '2009-10', to: '2012-09', degree: 'Bachelor of Science, Economics', school: 'FernUniversität in Hagen', focus: 'BWL, VWL, Marketing, strategische Planung' },
  { from: '2007-09', to: '2009-03', degree: 'Master of Science, Informatik', school: 'Hochschule Karlsruhe (HKA)', focus: '' },
  { from: '2004-09', to: '2007-09', degree: 'Bachelor of Science, Informatik', school: 'Hochschule Karlsruhe (HKA)', focus: 'Verteilte Systeme, objektorientierte Programmierung, Software-Architekturen, Algorithmen, Multimedia, Datenbanken, mobile Anwendungen' },
];
