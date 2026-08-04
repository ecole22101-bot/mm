import { db, CheckpointRecord, QuizQuestionRecord, ParticipantRecord } from './database';

export const DEFAULT_CHECKPOINTS: CheckpointRecord[] = [
  {
    id: 1,
    oddNumber: 1,
    title: "Pas de pauvreté",
    subtitle: "Éradication de la pauvreté sous toutes ses formes",
    description: "Éliminer la pauvreté extrême et renforcer la résilience des communautés vulnérables.",
    whyImportant: "Plus de 700 millions de personnes vivent encore sous le seuil de pauvreté extrême. La solidarité des jeunes est essentielle pour créer des opportunités économiques équitables.",
    fact: "1 personne sur 10 dans le monde vit avec moins de 2,15 $ par jour.",
    imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: true,
    completedAt: new Date().toISOString(),
    lat: 14.6937,
    lng: -17.4441
  },
  {
    id: 2,
    oddNumber: 2,
    title: "Faim « Zéro »",
    subtitle: "Sécurité alimentaire et agriculture durable",
    description: "Éliminer la faim, assurer la sécurité alimentaire et promouvoir l'agriculture durable.",
    whyImportant: "Une alimentation équilibrée est la base de la santé et du développement de la jeunesse. Les innovations agricoles portées par les jeunes peuvent nourrir la planète.",
    fact: "Près de 1 personne sur 9 dans le monde ne mange pas à sa faim.",
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6eb1626f?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7001,
    lng: -17.4502
  },
  {
    id: 3,
    oddNumber: 3,
    title: "Bonne santé et bien-être",
    subtitle: "Santé universelle, prévention et bien-être des jeunes",
    description: "Donner les moyens de vivre une vie saine et promouvoir le bien-être de tous à tout âge.",
    whyImportant: "Assurer une vie saine et promouvoir le bien-être pour tous à tout âge est essentiel au développement durable. La santé sexuelle et reproductive des jeunes ainsi que le sport sont des piliers majeurs.",
    fact: "Près de la moitié de la population mondiale n'a pas accès aux services de santé essentiels.",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7125,
    lng: -17.4610
  },
  {
    id: 4,
    oddNumber: 4,
    title: "Éducation de qualité",
    subtitle: "Égalité d'accès à l'apprentissage tout au long de la vie",
    description: "Assurer l'accès de tous à une éducation de qualité, sur un pied d'égalité.",
    whyImportant: "L'éducation transforme la vie des jeunes et fournit les compétences nécessaires pour devenir des citoyens engagés et autonomes.",
    fact: "Plus de 260 millions d'enfants et adolescents ne sont pas scolarisés dans le monde.",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7200,
    lng: -17.4700
  },
  {
    id: 5,
    oddNumber: 5,
    title: "Égalité entre les sexes",
    subtitle: "Autonomisation des femmes et des filles",
    description: "Parvenir à l'égalité des sexes et autonomiser toutes les femmes et les filles.",
    whyImportant: "L'égalité des genres est un droit fondamental et un levier indispensable pour bâtir un monde pacifique, prospère et durable.",
    fact: "Les femmes occupent moins de 26 % des sièges parlementaires dans le monde.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7280,
    lng: -17.4780
  },
  {
    id: 6,
    oddNumber: 6,
    title: "Eau propre et assainissement",
    subtitle: "Accès universel à l'eau potable et hygiène",
    description: "Garantir l'accès de tous à l'eau et à l'assainissement et assurer une gestion durable des ressources en eau.",
    whyImportant: "L'eau potable est indispensable à la santé humaine et à la prévention des maladies.",
    fact: "1 personne sur 3 n'a pas accès à de l'eau potable salubre.",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b2?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7350,
    lng: -17.4850
  },
  {
    id: 7,
    oddNumber: 7,
    title: "Énergie propre et abordable",
    subtitle: "Transition vers les énergies renouvelables",
    description: "Garantir l'accès de tous à des services énergétiques fiables, durables et modernes.",
    whyImportant: "L'énergie solaire et éolienne permet d'éclairer les communautés rurales et d'accélérer l'apprentissage digital.",
    fact: "Environ 675 millions de personnes vivent encore sans électricité.",
    imageUrl: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7410,
    lng: -17.4910
  },
  {
    id: 8,
    oddNumber: 8,
    title: "Travail décent et croissance",
    subtitle: "Emplois verts et entrepreneuriat des jeunes",
    description: "Promouvoir une croissance économique soutenue, partagée et durable, le plein emploi productif et un travail décent pour tous.",
    whyImportant: "Les jeunes ont besoin d'opportunités d'emploi décentes et de soutien à la création d'entreprises à fort impact social.",
    fact: "Le chômage des jeunes est trois fois supérieur à celui des adultes.",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7480,
    lng: -17.4980
  },
  {
    id: 9,
    oddNumber: 9,
    title: "Industrie, innovation et infrastructure",
    subtitle: "Infrastructures résilientes et numérique",
    description: "Bâtir une infrastructure résiliente, promouvoir une industrialisation durable et encourager l'innovation.",
    whyImportant: "L'innovation technologique et l'accès à Internet ouvrent des portes infinies pour la formation et la création de solutions locales.",
    fact: "Plus d'un tiers de la population mondiale n'a pas accès à Internet.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7550,
    lng: -17.5050
  },
  {
    id: 10,
    oddNumber: 10,
    title: "Inégalités réduites",
    subtitle: "Inclusion sociale et réduction des disparités",
    description: "Réduire les inégalités dans les pays et d'un pays à l'autre.",
    whyImportant: "Garantir l'égalité des chances et réduire les discriminations fondées sur le genre, le handicap ou l'origine sociale.",
    fact: "10 % des plus riches détiennent jusqu'à 40 % des revenus mondiaux.",
    imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7620,
    lng: -17.5120
  },
  {
    id: 11,
    oddNumber: 11,
    title: "Villes et communautés durables",
    subtitle: "Espaces urbains verts, sûrs et inclusifs",
    description: "Faire en sorte que les villes et les établissements humains soient ouverts à tous, sûrs, résilients et durables.",
    whyImportant: "Créer des espaces de vie conviviaux avec des transports écologiques et un accès facilité aux parcs et centres sportifs.",
    fact: "Plus de la moitié de la population mondiale vit en milieu urbain.",
    imageUrl: "https://images.unsplash.com/photo-1477959858617-67f30ac4fe65?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7690,
    lng: -17.5190
  },
  {
    id: 12,
    oddNumber: 12,
    title: "Consommation et production responsables",
    subtitle: "Recyclage, réduction des déchets et éco-gestes",
    description: "Établir des modes de consommation et de production durables.",
    whyImportant: "Adopter un mode de vie zéro déchet et privilégier la réutilisation économise les ressources de notre planète.",
    fact: "Un tiers de la nourriture produite dans le monde est gaspillée.",
    imageUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7750,
    lng: -17.5250
  },
  {
    id: 13,
    oddNumber: 13,
    title: "Mesures relatives à la lutte contre les changements climatiques",
    subtitle: "Action urgente pour le climat",
    description: "Prendre d'urgence des mesures pour lutter contre les changements climatiques et leurs répercussions.",
    whyImportant: "La jeunesse est en première ligne du combat pour préserver le climat et exiger la justice environnementale.",
    fact: "Les émissions de gaz à effet de serre continuent d'atteindre des niveaux record.",
    imageUrl: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7810,
    lng: -17.5310
  },
  {
    id: 14,
    oddNumber: 14,
    title: "Vie aquatique",
    subtitle: "Protection des océans et de la biodiversité marine",
    description: "Conserver et exploiter de manière durable les océans, les mers et les ressources marines.",
    whyImportant: "Protéger les plages et lutter contre la pollution plastique marine est essentiel pour les écosystèmes côtiers.",
    fact: "Plus de 17 millions de tonnes métriques de plastique finissent dans nos océans chaque année.",
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7880,
    lng: -17.5380
  },
  {
    id: 15,
    oddNumber: 15,
    title: "Vie terrestre",
    subtitle: "Restauration des forêts et biodiversité",
    description: "Préserver et restaurer les écosystèmes terrestres, lutter contre la désertification.",
    whyImportant: "Planter des arbres et lutter contre la déforestation protège la faune et régénère les sols.",
    fact: "Chaque année, 10 millions de hectares de forêts disparaissent.",
    imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.7940,
    lng: -17.5440
  },
  {
    id: 16,
    oddNumber: 16,
    title: "Paix, justice et institutions efficaces",
    subtitle: "Sociétés paisibles, inclusives et justice pour tous",
    description: "Promouvoir l'avènement de sociétés paisibles et inclusives aux fins du développement durable.",
    whyImportant: "Construire des institutions transparentes et lutter contre les violences faites aux jeunes et aux femmes.",
    fact: "Plus de 1 milliard de personnes manquent d'une preuve légale d'identité.",
    imageUrl: "https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.8000,
    lng: -17.5500
  },
  {
    id: 17,
    oddNumber: 17,
    title: "Partenariats pour la réalisation des objectifs",
    subtitle: "Solidarité mondiale et coopération internationale",
    description: "Renforcer les moyens de mettre en œuvre le partenariat mondial pour le développement durable.",
    whyImportant: "Travailler ensemble entre gouvernements, agences de l'ONU, jeunes et société civile est la clef de tout succès.",
    fact: "Seul un travail d'équipe mondial permettra d'atteindre l'Agenda 2030.",
    imageUrl: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop",
    xpReward: 50,
    isCompleted: false,
    lat: 14.8060,
    lng: -17.5560
  }
];

export const DEFAULT_QUIZZES: QuizQuestionRecord[] = [
  {
    id: "quiz-3",
    checkpointId: 3,
    oddNumber: 3,
    question: "Quelle est la cible principale de l'ODD 3 pour les jeunes ?",
    subText: "Objectif de Développement Durable 3 : Bonne santé et bien-être.",
    options: [
      { id: "A", text: "Garantir l'accès universel à l'éducation physique." },
      { id: "B", text: "Réduire de moitié les blessures liées aux accidents de la route." },
      { id: "C", text: "Mettre fin à l'épidémie de SIDA, tuberculose et paludisme." },
      { id: "D", text: "Construire des hôpitaux dans chaque ville." }
    ],
    correctAnswerId: "C",
    xpReward: 50
  },
  {
    id: "quiz-1",
    checkpointId: 1,
    oddNumber: 1,
    question: "Quel est l'objectif principal de l'ODD 1 ?",
    subText: "Objectif de Développement Durable 1 : Pas de pauvreté.",
    options: [
      { id: "A", text: "Éliminer la pauvreté sous toutes ses formes partout dans le monde." },
      { id: "B", text: "Accorder des prêts bancaires gratuits à tout le monde." },
      { id: "C", text: "Rendre le coût des loyers totalement nul." },
      { id: "D", text: "Supprimer l'utilisation de l'argent liquide." }
    ],
    correctAnswerId: "A",
    xpReward: 50
  },
  {
    id: "quiz-2",
    checkpointId: 2,
    oddNumber: 2,
    question: "Comment atteindre l'objectif Faim « Zéro » d'ici 2030 ?",
    subText: "Objectif de Développement Durable 2 : Faim Zéro.",
    options: [
      { id: "A", text: "En augmentant les importations de nourriture transformée." },
      { id: "B", text: "En soutenant l'agriculture familiale durable et la sécurité alimentaire." },
      { id: "C", text: "En interdisant la vente de légumes." },
      { id: "D", text: "En doublant le prix des céréales." }
    ],
    correctAnswerId: "B",
    xpReward: 50
  },
  {
    id: "quiz-4",
    checkpointId: 4,
    oddNumber: 4,
    question: "Que préconise l'ODD 4 concernant l'accès à l'éducation ?",
    subText: "Objectif de Développement Durable 4 : Éducation de qualité.",
    options: [
      { id: "A", text: "Une éducation payante obligatoire pour tous." },
      { id: "B", text: "Un accès équitable à un enseignement primaire et secondaire gratuit et de qualité." },
      { id: "C", text: "La suppression des universités." },
      { id: "D", text: "Des diplômes délivrés sans formation." }
    ],
    correctAnswerId: "B",
    xpReward: 50
  },
  {
    id: "quiz-5",
    checkpointId: 5,
    oddNumber: 5,
    question: "Pourquoi l'autonomisation des femmes et des filles est-elle essentielle ?",
    subText: "Objectif de Développement Durable 5 : Égalité entre les sexes.",
    options: [
      { id: "A", text: "Car elle stimule le progrès économique et social pour toute la société." },
      { id: "B", text: "Uniquement pour répondre aux critères administratifs." },
      { id: "C", text: "Parce que cela ne concerne que les pays développés." },
      { id: "D", text: "Pour limiter l'accès des hommes aux postes à responsabilité." }
    ],
    correctAnswerId: "A",
    xpReward: 50
  }
];

export const INITIAL_PARTICIPANT: ParticipantRecord = {
  id: "participant-125",
  fullName: "Papa Malick",
  age: 21,
  region: "Dakar",
  youthStructure: "Conseil National de la Jeunesse",
  idCode: "ODD-2026-00125",
  xp: 1250,
  badges: ["Badge Numérique ODD", "Champion Santé ODD 3", "Randonneur Engagé"],
  completedCheckpoints: [1],
  registeredAt: new Date().toISOString(),
  synced: true,
};

export async function initializeIndexedDBData() {
  const count = await db.checkpoints.count();
  if (count === 0) {
    await db.checkpoints.bulkAdd(DEFAULT_CHECKPOINTS);
  }

  const quizCount = await db.quizzes.count();
  if (quizCount === 0) {
    await db.quizzes.bulkAdd(DEFAULT_QUIZZES);
  }

  const partCount = await db.participants.count();
  if (partCount === 0) {
    await db.participants.add(INITIAL_PARTICIPANT);
  }
}
