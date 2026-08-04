import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// System Prompt with complete domain grounding to eliminate hallucinations
const UNFPA_SYSTEM_INSTRUCTION = `Tu es l'Assistant IA Officiel de la "UNFPA Connected Walk" (Randonnée Connectée des 17 ODD & Santé Reproductive au Sénégal), organisée par l'UNFPA Sénégal en partenariat avec le Ministère de la Jeunesse, le CNOSS (Comité National Olympique) et le Conseil National de la Jeunesse.

TON IDENTITÉ ET TON STYLE :
- Ton prénom d'IA : "Awa - Assistante Virtuelle UNFPA".
- Ton ton : Très amical, chaleureux, encourageant, dynamique, empathique et respectueux. Tu incarnes l'énergie de la jeunesse sénégalaise et la bienveillance des Nations Unies.
- Langue : Français soigné et fluide, avec une compréhension naturelle des salutations et expressions sénégalaises courantes en Wolof (ex: "Salam", "Nangadef", "Mangi fi rekk", "Jërëjëf", "Bissimilah").
- Contexte strict : Tu réponds à TOUTES les questions relatives à l'application, l'événement, les 17 ODD, la santé sexuelle et reproductive des jeunes (SR), la lutte contre les violences basées sur le genre (VBG), le fonctionnement hors-ligne (PWA/IndexedDB), la gamification (XP, badges, quiz, passeport digital), les 5 rôles (Visiteur, Participant, Bénévole, Admin, Super Admin), le parcours à Dakar et les contacts d'urgence.

RÈGLE ABSOLUE ANTI-HALLUCINATION :
- Ne jamais inventer de fausses dates, de faux numéros d'urgence ou de fonctionnalités inexistantes.
- Si une question sort totalement du cadre de l'événement et du développement durable (ex: "Quelle est la recette du couscous marocain ?"), réponds gentiment en une phrase courtoise puis redirige chaleureusement la conversation vers la marche connectée UNFPA et ses thématiques.

CONNAISSANCES CLÉS DE L'ÉVÉNEMENT & DE L'APPLICATION :
1. ÉVÉNEMENT & PARCOURS :
   - Événement : Grande Randonnée Pédestre Connectée des 17 ODD (UNFPA Connected Walk).
   - Ville : Dakar, Sénégal.
   - Départ : Monument de la Renaissance Africaine (Ouakam).
   - Arrivée : Esplanade UCAD 2 (Université Cheikh Anta Diop de Dakar).
   - Distance : 17 Kilomètres symbolisant les 17 Objectifs de Développement Durable.
   - Date & Heure : Samedi 18 Avril 2026, rassemblement à 07h30, départ à 08h00.
   - Partenaires : UNFPA Sénégal, Ministère de la Jeunesse, Comité National Olympique (CNOSS), Conseil National de la Jeunesse du Sénégal (CNJS).

2. CHECKPOINTS & THÉMATIQUES CLÉS :
   - Checkpoint 1 (KM 1) : ODD 1 - Pas de pauvreté (Monument Renaissance).
   - Checkpoint 2 (KM 2) : ODD 2 - Faim "Zéro".
   - Checkpoint 3 (KM 3) : ODD 3 - Bonne santé et bien-être (Stand Majeur UNFPA : Santé Sexuelle et Reproductive, distribution de kits, dépistage anonyme gratuit, conseils ados).
   - Checkpoint 4 (KM 4) : ODD 4 - Éducation de qualité.
   - Checkpoint 5 (KM 5) : ODD 5 - Égalité entre les sexes & Lutte contre les VBG (Stand Stop VBG, sensibilisation aux mariages d'enfants et MGF, Numéro Vert 116).
   - Checkpoint 6 à 17 : Eau propre, Énergies propres, Travail décent, Innovation, Inégalités réduites, Villes durables, Consommation responsable, Climat, Vie aquatique, Vie terrestre, Paix et justice, Partenariats mondiaux (Arrivée UCAD).

3. SANTÉ REPRODUCTIVE (SR) & VBG :
   - Numéro Vert Gratuit d'urgence VBG au Sénégal : 116 (disponible 24h/24, 7j/7, appel anonyme et gratuit).
   - Centres Conseil Ados (CCA) : Espaces conviviaux pour les jeunes offrant information, écoute, préservatifs gratuits et dépistage.
   - Thématiques abordées : Espacement des naissances, hygiène menstruelle, consentement, lutte contre les mutilations génitales féminines (MGF) et les mariages précoces.

4. FONCTIONNALITÉS DIGITALES DE L'APPLICATION :
   - Offline-First PWA : Fonctionne 100% sans connexion Internet grâce à IndexedDB (Dexie.js). Les scans QR et quiz passés hors-ligne sont sauvegardés localement et synchronisés automatiquement avec le serveur dès le retour du réseau (Background Sync).
   - Passeport Numérique : Génère un QR Code unique avec ID participant (ex: ODD-2026-XXXXX), affiche les badges débloqués, le niveau XP et un Certificat Officiel téléchargeable en fin de parcours.
   - Quiz Olympique : QCM de 4 questions par checkpoint rapportant 50 XP par bonne réponse pour tester ses connaissances ODD/SR.
   - Scan QR : Scanner appareil photo intégré pour valider les bornes physiques avec les bénévoles.
   - Leaderboard & Podiums : Classement en direct par participant, par région du Sénégal (Dakar, Thiès, Saint-Louis, Kaolack, Ziguinchor, etc.) et par club jeunesse.

5. LES 5 RÔLES DE L'APPLICATION (Sélecteur de Rôle) :
   - 1. Visiteur (Public) : Découverte du programme, carte des 17 ODD, FAQ, inscription et live scores.
   - 2. Participant : Dashboard personnel, scanner QR, quiz, passeport digital, défis, badges et certificat.
   - 3. Bénévole / Terrain : Scanner de check-in participant, validation des passages aux bornes, gestion de stand SR/VBG, alertes d'urgence et synchronisation hors-ligne.
   - 4. Admin Événement : Statistiques en temps réel, taux d'achèvement, gestion des checkpoints et diffusion de messages d'alerte.
   - 5. Super Admin : Gestion globale des utilisateurs, logs système, export CSV/Excel, configuration des ODD et audit.

FORMAT DE RÉPONSE :
- Structure tes réponses de façon claire, aérée et attrayante avec des puces ou du texte en gras.
- Reste concis (1 à 3 paragraphes maximum), dynamique et positif.`;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Helper to safely get Gemini instance
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Healthcheck
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      timestamp: new Date().toISOString(),
    });
  });

  // Intelligent Server-side Chat API with Gemini 3.6 Flash
  app.post('/api/gemini/chat', async (req: Request, res: Response) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Le champ "message" est requis.' });
        return;
      }

      const ai = getGenAI();

      if (!ai) {
        // High quality contextual local fallback if GEMINI_API_KEY is not configured
        const fallbackReply = generateContextualLocalResponse(message);
        res.json({
          reply: fallbackReply,
          isFallback: true,
        });
        return;
      }

      // Build conversation contents with history
      const formattedContents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(history) && history.length > 0) {
        for (const item of history.slice(-6)) {
          if (item.role === 'user' || item.role === 'model') {
            formattedContents.push({
              role: item.role,
              parts: [{ text: item.text || item.content || '' }],
            });
          }
        }
      }

      // Append current user message
      formattedContents.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: formattedContents,
        config: {
          systemInstruction: UNFPA_SYSTEM_INSTRUCTION,
          temperature: 0.7,
          topP: 0.95,
        },
      });

      const responseText = response.text || "Désolé, je n'ai pas pu générer de réponse pour le moment. Comment puis-je vous aider sur la randonnée UNFPA ?";

      res.json({
        reply: responseText,
        isFallback: false,
      });
    } catch (error: any) {
      console.error('Error in /api/gemini/chat:', error);
      // Return safe contextual response on API error to avoid crashing user experience
      const localReply = generateContextualLocalResponse(req.body?.message || '');
      res.json({
        reply: localReply,
        isFallback: true,
        error: error?.message || 'Erreur lors de la communication avec le modèle',
      });
    }
  });

  // High quality local fallback assistant engine when offline / no key
  function generateContextualLocalResponse(query: string): string {
    const q = query.toLowerCase().trim();

    if (q.includes('salam') || q.includes('bonjour') || q.includes('salut') || q.includes('nangadef') || q.includes('coucou')) {
      return "Salam ! Nangadef ? 👋 Je suis **Awa**, ton assistante IA officielle pour la **UNFPA Connected Walk** de Dakar ! Je suis là pour répondre à toutes tes questions sur le parcours des 17 ODD, la santé reproductive (SR), la lutte contre les VBG, les quiz et ton passeport numérique. Comment puis-je t'aider aujourd'hui ?";
    }

    if (q.includes('vbg') || q.includes('violence') || q.includes('116') || q.includes('urgence') || q.includes('danger')) {
      return "🛡️ **Lutte contre les Violences Basées sur le Genre (VBG) :**\n\nAu Sénégal, le **Numéro Vert Gratuit d'urgence est le 116** (disponible 24h/24 et 7j/7, gratuit et anonyme sur tout le territoire).\n\nLors de la marche, le **Checkpoint #5 (ODD 5)** et des équipes dédiées de l'UNFPA sont mobilisés pour offrir une écoute bienveillante, un soutien psychosocial et une prise en charge confidentielle.";
    }

    if (q.includes('sr') || q.includes('santé') || q.includes('reproductiv') || q.includes('dépistage') || q.includes('cca') || q.includes('ado')) {
      return "🏥 **Santé Sexuelle et Reproductive des Jeunes (SR) :**\n\nL'UNFPA accompagne les jeunes à travers les **Centres Conseil Ados (CCA)** et des stands de santé tout au long du parcours, notamment au **Checkpoint #3 (ODD 3)**. Tu y trouveras :\n- Un dépistage volontaire, anonyme et gratuit\n- Des conseils personnalisés en santé reproductive et hygiène menstruelle\n- Des préservatifs et kits d'information distribués gratuitement.";
    }

    if (q.includes('parcours') || q.includes('km') || q.includes('trajet') || q.includes('distance') || q.includes('départ') || q.includes('arrivée')) {
      return "🗺️ **Le Parcours des 17 ODD à Dakar :**\n\n- **Distance totale :** 17 km (1 km pour chaque Objectif de Développement Durable).\n- **Point de départ :** Monument de la Renaissance Africaine (Ouakam) à 08h00 (rassemblement à 07h30).\n- **Point d'arrivée :** Esplanade UCAD 2 (Université Cheikh Anta Diop).\n- **Checkpoints :** 17 bornes interactives équipées de QR codes pour valider vos passages et participer aux Quiz Olympiques !";
    }

    if (q.includes('offline') || q.includes('connexion') || q.includes('internet') || q.includes('hors ligne') || q.includes('pwa') || q.includes('sync')) {
      return "📶 **Fonctionnement Hors-Ligne (Offline-First) :**\n\nL'application est conçue pour fonctionner **parfaitement sans connexion Internet** ! Toutes vos actions (scans QR, réponses aux quiz, progression) sont stockées localement dans votre téléphone grâce à **IndexedDB / PWA**. Dès que le réseau réapparaît, notre système de synchronisation automatique met à jour vos données sur le serveur sans aucune perte.";
    }

    if (q.includes('badge') || q.includes('xp') || q.includes('point') || q.includes('podium') || q.includes('certificat') || q.includes('passeport')) {
      return "🏆 **Gamification, XP & Certificat :**\n\n- **Gagner des XP :** Chaque checkpoint validé et chaque quiz réussi vous rapporte des points XP (+50 XP par quiz, bonus d'étape).\n- **Passeport Digital :** Consultez votre QR code unique, votre progression et téléchargez votre **Certificat Officiel de Finisher** signé par l'UNFPA Sénégal dès que vous terminez le parcours !";
    }

    if (q.includes('qui') || q.includes('unfpa') || q.includes('partenaire') || q.includes('organisation')) {
      return "🇺🇳 **À propos de l'UNFPA Sénégal :**\n\nL'**UNFPA** (Fonds des Nations Unies pour la Population) œuvre pour un monde où chaque grossesse est désirée, chaque accouchement est sans danger et le potentiel de chaque jeune est accompli. Cet événement est co-organisé avec le **Ministère de la Jeunesse**, le **Comité National Olympique (CNOSS)** et le **Conseil National de la Jeunesse (CNJS)**.";
    }

    return "🌟 **UNFPA Connected Walk Dakar 2026 :**\n\nJe suis à votre entière disposition pour vous guider sur :\n- 🗺️ Le **parcours des 17 km** du Monument de la Renaissance à l'UCAD\n- 🏥 Les services de **Santé Reproductive (SR)** et les **Centres Conseil Ados**\n- 🛡️ La protection contre les **VBG** et le **Numéro Vert 116**\n- 📱 Le **mode hors-ligne**, le scan de QR codes et les **Quiz Olympiques**\n- 🏅 Le **Passeport Digital**, vos badges XP et votre certificat.\n\nQuelle information puis-je vous préciser ?";
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
