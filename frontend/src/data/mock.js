// Mock data for Audrey Zita TSANGUE NGUEMEDJIO Portfolio

export const personalInfo = {
  name: "Audrey Zita TSANGUE NGUEMEDJIO",
  title: "Ingénieure en Medizintechnik",
  degree: "B.Eng.",
  location: "Friedberg, Deutschland",
  email: "audrey.tsangue@email.de",
  phone: "+49 123 456 7890",
  linkedin: "linkedin.com/in/audrey-tsangue",
  tagline: "Spezialisiert auf regulatorische Anforderungen und technische Innovationen in der Medizintechnik"
};

export const expertise = [
  {
    id: 1,
    category: "Normative Expertise",
    icon: "FileCheck",
    items: ["MDR (Medical Device Regulation)", "ISO 13485", "ISO 14971", "IEC 62304", "Qualitätsmanagement"],
    description: "Fundierte Kenntnisse in regulatorischen Anforderungen und Sicherheitsstandards für Medizinprodukte"
  },
  {
    id: 2,
    category: "Technische Kompetenz",
    icon: "Cpu",
    items: ["CAD-Design", "Radiologie", "PSF/MTF-Analyse", "Bildgebung", "Signalverarbeitung"],
    description: "Expertise in technischen Analysemethoden und computergestütztem Design für medizinische Geräte"
  },
  {
    id: 3,
    category: "Geräte & Material",
    icon: "Monitor",
    items: ["CT-Scanner", "Oszilloskop", "Röntgengeräte", "Medizinische Sensoren", "Prüfgeräte"],
    description: "Praktische Erfahrung mit diagnostischen Geräten und Messinstrumenten"
  }
];

export const experience = [
  {
    id: 1,
    position: "Praktikantin Medizintechnik",
    company: "Siemens Healthineers",
    location: "Erlangen",
    period: "2023 - 2024",
    description: "Analyse der Point Spread Function (PSF) und Modulation Transfer Function (MTF) in der Radiologie. Qualitätssicherung von CT-Bildgebungssystemen.",
    highlights: [
      "PSF/MTF-Charakterisierung für CT-Systeme",
      "Dokumentation gemäß MDR-Anforderungen",
      "Zusammenarbeit mit interdisziplinären Teams"
    ]
  },
  {
    id: 2,
    position: "Werkstudentin Qualitätsmanagement",
    company: "B. Braun Melsungen AG",
    location: "Melsungen",
    period: "2022 - 2023",
    description: "Unterstützung bei der Umsetzung von ISO 13485 und Risikomanagement nach ISO 14971.",
    highlights: [
      "Prozessoptimierung im QM-System",
      "Risikoanalysen für Medizinprodukte",
      "Interne Audits und Dokumentation"
    ]
  }
];

export const education = [
  {
    id: 1,
    degree: "B.Eng. Medizintechnik",
    institution: "Technische Hochschule Mittelhessen",
    location: "Friedberg",
    period: "2020 - 2024",
    focus: "Schwerpunkt: Bildgebende Verfahren und Regulatorik",
    thesis: "Bachelorarbeit: Analyse der PSF/MTF in CT-Bildgebungssystemen"
  },
  {
    id: 2,
    degree: "Abitur",
    institution: "Gymnasium",
    location: "Kamerun",
    period: "2018",
    focus: "Naturwissenschaftlicher Zweig",
    thesis: ""
  }
];

export const skills = {
  software: ["MATLAB", "SolidWorks", "AutoCAD", "Python", "MS Office"],
  languages: [
    { name: "Deutsch", level: "Fließend" },
    { name: "Englisch", level: "Fließend" },
    { name: "Französisch", level: "Muttersprache" }
  ],
  certifications: ["ISO 13485 Internal Auditor", "Projektmanagement Grundlagen"]
};

export const navLinks = [
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Erfahrung" },
  { id: "education", label: "Ausbildung" },
  { id: "contact", label: "Kontakt" }
];
