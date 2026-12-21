export type Localized = { fr: string; en: string; km: string }

export type LabStatus = 'live' | 'prototype' | 'private' | 'wip' | 'experiment'

export type LabProject = {
  id: string
  name: Localized
  kicker: Localized
  status: LabStatus
  problem: Localized
  approach: Localized
  stack: string[]
  shows: Localized
  blogSlug?: string
  featured?: boolean
}

// Volontairement générique : aucune URL, aucun sous-domaine ni nom d'app perso.
// Les réalisations sont présentées par capacité, avec la mention « démo privée sur demande ».
export const labProjects: LabProject[] = [
  {
    id: 'orchestration-agents',
    name: {
      fr: "Orchestration d'agents IA",
      en: 'AI agent orchestration',
      km: 'ការរៀបចំ agents AI'
    },
    kicker: {
      fr: 'Infra perso & agents au quotidien',
      en: 'Personal infra & everyday agents',
      km: 'ហេដ្ឋារចនាសម្ព័ន្ធផ្ទាល់ខ្លួន និង agents ប្រចាំថ្ងៃ'
    },
    status: 'live',
    problem: {
      fr: "Faire tourner un écosystème perso de ~22 services (mails, veille, publication, agents) sans dépendre d'un SaaS ni y passer mes soirées.",
      en: 'Run a personal ecosystem of ~22 services (mail, watch, publishing, agents) without depending on a SaaS or spending my evenings on it.',
      km: 'បង្វិលប្រព័ន្ធផ្ទាល់ខ្លួនប្រហែល ២២ សេវាកម្ម (អ៊ីមែល តាមដាន ការបោះពុម្ព agents) ដោយមិនពឹងលើ SaaS ឬចំណាយពេលយប់។'
    },
    approach: {
      fr: "Serveur perso auto-hébergé (Caddy, conteneurs, monitoring, backups, déploiement par CI uniquement) + bot Discord maison et orchestration multi-agents : serveurs MCP, skills custom, suivi des budgets et quotas.",
      en: 'Self-hosted personal server (Caddy, containers, monitoring, backups, CI-only deploys) plus a home-made Discord bot and multi-agent orchestration: MCP servers, custom skills, budget and quota tracking.',
      km: 'ម៉ាស៊ីនផ្ទាល់ខ្លួនស្វ័យបង្ហោះ (Caddy កុងតឺន័រ monitoring backups ដាក់ពង្រាយតាម CI តែប៉ុណ្ណោះ) + bot Discord ធ្វើដោយខ្លួនឯង និងការរៀបចំ agents ច្រើន៖ MCP servers skills ផ្ទាល់ខ្លួន និងការតាមដានថវិកា/quota។'
    },
    stack: ['Python', 'Docker', 'Caddy', 'Scaleway', 'Discord', 'MCP'],
    shows: {
      fr: 'Opérer une infra souveraine et outiller des agents en production — pas seulement des démos.',
      en: 'Operating sovereign infrastructure and tooling agents in production — not just demos.',
      km: 'ដំណើរការហេដ្ឋារចនាសម្ព័ន្ធអធិបតេយ្យ និងបង្កើតឧបករណ៍ agents ក្នុងផលិតកម្ម — មិនមែនត្រឹមជាការសាកល្បងបង្ហាញទេ។'
    },
    blogSlug: 'ai-augmented-dev-infrastructure',
    featured: true
  },
  {
    id: 'side-scroller-3d',
    name: {
      fr: 'Side-scroller 3D',
      en: '3D side-scroller',
      km: 'ហ្គេម 3D ខាងក្រោយ'
    },
    kicker: {
      fr: 'Prototype 3D chaleureux',
      en: 'Warm 3D prototype',
      km: 'គម្រោងសាកល្បង 3D ដ៏កក់ក្តៅ'
    },
    status: 'prototype',
    problem: {
      fr: "Un side-scroller 3D chaleureux peut-il donner envie de parcourir tout le niveau pour récolter chaque objet ?",
      en: 'Can a warm 3D side-scroller make you want to explore the whole level to collect every single item?',
      km: 'តើហ្គេម 3D ដ៏កក់ក្តៅអាចធ្វើឱ្យចង់រុករកគ្រប់កម្រិតដើម្បីប្រមូលវត្ថុទាំងអស់ឬទេ?'
    },
    approach: {
      fr: 'Monde 3D WebGL fait main avec des agents de code : collecte, 3 vies, 4 checkpoints, commandes clavier et tactiles.',
      en: 'A WebGL 3D world hand-built with coding agents: collectibles, 3 lives, 4 checkpoints, keyboard and touch controls.',
      km: 'ពិភព 3D WebGL បង្កើតដោយដៃជាមួយ agents៖ ការប្រមូលវត្ថុ ៣ ជីវិត ៤ checkpoints និងការគ្រប់គ្រងដោយក្តារចុច/ប៉ះ។'
    },
    stack: ['Three.js', 'WebGL', 'JavaScript', 'Game design'],
    shows: {
      fr: 'Prototyper vite une expérience 3D complète et jouable, direction artistique incluse.',
      en: 'Rapidly prototyping a complete, playable 3D experience — art direction included.',
      km: 'បង្កើតបទពិសោធន៍ 3D ពេញលេញលេងបានយ៉ាងលឿន រួមទាំងទិសដៅសិល្បៈ។'
    },
    featured: true
  },
  {
    id: 'coffre-photo',
    name: {
      fr: 'Coffre photo/vidéo privé',
      en: 'Private photo/video vault',
      km: 'ទូរផ្ទុករូបថត/វីដេអូឯកជន'
    },
    kicker: {
      fr: 'PWA auto-hébergée · en cours',
      en: 'Self-hosted PWA · in progress',
      km: 'PWA ស្វ័យបង្ហោះ · កំពុងអភិវឌ្ឍ'
    },
    status: 'wip',
    problem: {
      fr: 'Partager photos et vidéos privées entre deux personnes sans confier ses souvenirs à un cloud tiers.',
      en: 'Sharing private photos and videos between two people without handing memories to a third-party cloud.',
      km: 'ចែករំលែករូបថត និងវីដេអូឯកជនរវាងមនុស្សពីរនាក់ ដោយមិនប្រគល់អនុស្សាវរីយ៍ទៅ cloud ផ្សេង។'
    },
    approach: {
      fr: 'PWA SvelteKit trilingue auto-hébergée, stockage objet S3 pour photos et vidéos ; compagnon mobile Expo en cours — pas encore livré.',
      en: 'Self-hosted trilingual SvelteKit PWA, S3 object storage for photos and videos; Expo mobile companion in progress — not shipped yet.',
      km: 'PWA SvelteKit បីភាសាស្វ័យបង្ហោះ ផ្ទុករូបថត/វីដេអូលើ S3។ កម្មវិធីទូរស័ព្ទ Expo កំពុងអភិវឌ្ឍ — មិនទាន់បញ្ចប់ទេ។'
    },
    stack: ['SvelteKit', 'S3', 'PWA', 'i18n FR/EN/KM'],
    shows: {
      fr: "Concevoir un produit complet — stockage, confidentialité, UX mobile, trilingue — et assumer ce qui n'est pas encore fini.",
      en: 'Designing a complete product — storage, privacy, mobile UX, three languages — while being clear about what is not finished yet.',
      km: 'រចនាផលិតផលពេញលេញ — ការផ្ទុក ភាពឯកជន UX ទូរស័ព្ទ និងបីភាសា — ហើយទទួលស្គាល់អ្វីដែលមិនទាន់រួច។'
    },
    featured: true
  },
  {
    id: 'balade-3d-rpg',
    name: {
      fr: 'Balade 3D & mini-RPG cosy',
      en: 'Cosy 3D stroll & mini-RPG',
      km: 'ដើរលេង 3D និង mini-RPG កក់ក្តៅ'
    },
    kicker: {
      fr: 'Prototype 3D · exploration & dialogues',
      en: '3D prototype · exploration & dialogue',
      km: 'គម្រោងសាកល្បង 3D · រុករក និងសន្ទនា'
    },
    status: 'prototype',
    problem: {
      fr: 'Et si une balade 3D cosy devenait un mini-RPG avec des dialogues, des objectifs et des combats tour par tour ?',
      en: 'What if a cosy 3D stroll became a mini-RPG with dialogue, objectives and turn-based battles?',
      km: 'ចុះបើការដើរលេង 3D កក់ក្តៅក្លាយជា mini-RPG ជាមួយការសន្ទនា គោលដៅ និងការប្រយុទ្ធវេន?'
    },
    approach: {
      fr: 'Monde 3D Three.js, dialogues, trois objectifs à retrouver, combat J-RPG et contrôles tactiles.',
      en: 'Three.js 3D world, dialogue, three objectives to find, a J-RPG battle and touch controls.',
      km: 'ពិភព 3D Three.js ការសន្ទនា គោលដៅបីដែលត្រូវរក ការប្រយុទ្ធ J-RPG និងការគ្រប់គ្រងដោយប៉ះ។'
    },
    stack: ['Three.js', 'WebGL', 'JavaScript', 'Narration'],
    shows: {
      fr: 'Game design, narration et 3D temps réel dans un prototype qui tient sur mobile.',
      en: 'Game design, narrative and real-time 3D in a prototype that runs on mobile.',
      km: 'Game design ការនិទានរឿង និង 3D ពេលវេលាពិតក្នុងគម្រោងសាកល្បងដែលដំណើរការលើទូរស័ព្ទ។'
    }
  },
  {
    id: 'shooter-pixel-art',
    name: {
      fr: 'Shooter arcade pixel art',
      en: 'Pixel-art arcade shooter',
      km: 'ហ្គេមបាញ់ arcade pixel art'
    },
    kicker: {
      fr: 'Jeu navigateur · Canvas 2D',
      en: 'Browser game · Canvas 2D',
      km: 'ហ្គេមក្នុង browser · Canvas 2D'
    },
    status: 'prototype',
    problem: {
      fr: "Un jeu d'arcade court, satirique et immédiatement jouable dans le navigateur.",
      en: 'A short, satirical arcade game you can play right away in the browser.',
      km: 'ហ្គេម arcade ខ្លី ស្រួច និងលេងបានភ្លាមៗក្នុងកម្មវិធីរុករក។'
    },
    approach: {
      fr: "Shooter vertical en Canvas 2D : vagues d'ennemis, boss, sprites pixel art faits main, écran de score.",
      en: 'Vertical shooter on Canvas 2D: enemy waves, bosses, hand-made pixel art sprites, score screen.',
      km: 'ហ្គេមបាញ់បញ្ឈរលើ Canvas 2D៖ រលកសត្រូវ boss sprites pixel art ធ្វើដោយដៃ និងអេក្រង់ពិន្ទុ។'
    },
    stack: ['Canvas 2D', 'JavaScript', 'Pixel art'],
    shows: {
      fr: "Boucle de jeu, rythme et finition arcade — l'équivalent d'un kata technique, mais jouable.",
      en: 'Game loop, pacing and arcade polish — the equivalent of a technical kata, but playable.',
      km: 'ចង្វាក់ហ្គេម និងការបញ្ចប់បែប arcade — ដូច kata បច្ចេកទេស ប៉ុន្តែលេងបាន។'
    }
  },
  {
    id: 'liste-courses',
    name: {
      fr: 'Liste de courses partagée',
      en: 'Shared shopping list',
      km: 'បញ្ជីទិញឥវ៉ាន់រួមគ្នា'
    },
    kicker: {
      fr: 'PWA hors-ligne · usage privé',
      en: 'Offline PWA · private use',
      km: 'PWA ក្រៅបណ្តាញ · ប្រើប្រាស់ឯកជន'
    },
    status: 'private',
    problem: {
      fr: 'Une liste de courses partagée à deux doit marcher même quand le réseau tombe au supermarché.',
      en: 'A shopping list shared by two has to work even when the network drops in the supermarket.',
      km: 'បញ្ជីទិញឥវ៉ាន់រួមគ្នាសម្រាប់ពីរនាក់ ត្រូវដំណើរការទោះបីអស់បណ្តាញក៏ដោយ។'
    },
    approach: {
      fr: 'PWA bilingue FR/KM, hors-ligne avec synchronisation au retour du réseau, accès restreint à deux utilisateurs.',
      en: 'Bilingual FR/KM PWA, offline-first with sync when the network returns, restricted to two users.',
      km: 'PWA ពីរភាសា FR/KM ដំណើរការក្រៅបណ្តាញ និងធ្វើសមកាលកម្មពេលបណ្តាញត្រឡប់មកវិញ ចូលប្រើបានតែពីរនាក់។'
    },
    stack: ['PWA', 'Offline-first', 'i18n FR/KM'],
    shows: {
      fr: "Résilience réseau et simplicité d'usage : la technique s'efface derrière le besoin quotidien.",
      en: 'Network resilience and simplicity: the tech gets out of the way of the everyday need.',
      km: 'ភាពរឹងមាំចំពោះបណ្តាញ និងភាពងាយស្រួលប្រើ៖ បច្ចេកវិទ្យាលាក់ខ្លួននៅពីក្រោយតម្រូវការប្រចាំថ្ងៃ។'
    }
  },
  {
    id: 'tuteur-ia',
    name: {
      fr: 'Tuteur de langue propulsé par IA',
      en: 'AI-powered language tutor',
      km: 'គ្រូបង្រៀនភាសាដំណើរការដោយ AI'
    },
    kicker: {
      fr: 'Expérimentation LLM · mémoire & voix',
      en: 'LLM experiment · memory & voice',
      km: 'ការពិសោធន៍ LLM · ការចងចាំ និងសំឡេង'
    },
    status: 'experiment',
    problem: {
      fr: 'Un tuteur de langue proactif : corriger, expliquer, mémoriser, avec un mode dictionnaire et vocal.',
      en: 'A proactive language tutor: correct, explain, remember, with dictionary and voice modes.',
      km: 'គ្រូបង្រៀនភាសាសកម្ម៖ កែ ពន្យល់ ចងចាំ ជាមួយរបៀបវចនានុក្រម និងសំឡេង។'
    },
    approach: {
      fr: 'Assistant IA appuyé sur une mémoire vectorisée (pgvector) et GLM, pensé comme un compagnon apprentissage.',
      en: 'AI assistant backed by vector memory (pgvector) and GLM, designed as a learning companion.',
      km: 'ជំនួយការ AI ផ្អែកលើអនុស្សាវរីយ៍ vector (pgvector) និង GLM រចនាជាមិត្តរៀន។'
    },
    stack: ['Next.js', 'PostgreSQL', 'pgvector', 'GLM'],
    shows: {
      fr: "Appliquer les LLM à un usage intime et exigeant : la pédagogie, la mémoire et la voix.",
      en: 'Applying LLMs to an intimate, demanding use case: teaching, memory and voice.',
      km: 'ប្រើ LLM សម្រាប់ប្រធានបទជិតស្និទ្ធ និងតឹងរ៉ឹង៖ ការបង្រៀន ការចងចាំ និងសំឡេង។'
    }
  }
]

export const featuredLabProjects = labProjects.filter(p => p.featured)
