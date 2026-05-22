import type { TrainingModule } from "../types/training";

export const trainingModules: TrainingModule[] = [
  {
    id: "securite-poste",
    index: "01",
    title: "Accueil sécurité au poste",
    shortDescription: "Module dédié aux risques métiers et aux situations propres aux postes Kalhyge.",
    objective: "Comprendre les risques spécifiques du poste occupé et adopter les bons réflexes de sécurité dès l’arrivée sur site.",
    duration: "20 min",
    audience: "Nouveaux arrivants, opérateurs, encadrants terrain",
    skills: [
      "Identifier les risques du poste",
      "Respecter les consignes métier",
      "Réagir face à une situation dangereuse",
    ],
  },
  {
    id: "gestes-postures",
    index: "02",
    title: "Accueil sécurité gestes et postures",
    shortDescription: "Module dédié aux bons gestes, aux postures sûres et aux réflexes corporels essentiels.",
    objective: "Prévenir les blessures, les efforts mal répartis, les gestes répétitifs dangereux et les mauvaises postures au quotidien.",
    duration: "16 min",
    audience: "Tous les profils terrain",
    skills: [
      "Adopter une posture adaptée",
      "Limiter les gestes à risque",
      "Prévenir la fatigue physique",
    ],
  },
];