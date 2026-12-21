export type Localized = { fr: string; en: string; km: string }

export type LabStatus = 'live' | 'prototype' | 'private' | 'wip' | 'experiment'

export type LabProject = {
  id: string
  name: string
  kicker: Localized
  status: LabStatus
  problem: Localized
  approach: Localized
  stack: string[]
  shows: Localized
  url?: string
  urlLabel?: Localized
  blogSlug?: string
  featured?: boolean
}

export const labProjects: LabProject[] = [
  {
    id: 'chetbot-chetbox',
    name: 'Chetbot & chetbox',
    kicker: {
      fr: "Infra perso & orchestration d'agents",
      en: 'Personal infra & agent orchestration',
      km: 'ហេដ្ឋារចនាសម្ព័ន្ធផ្ទាល់ខ្លួន និងការរៀបចំ agents'
    },
    status: 'live',
    problem: {
      fr: "Faire tourner un écosystème perso de ~22 services (mails, veille, publication, agents) sans dépendre d'un SaaS ni y passer mes soirées.",
      en: 'Run a personal ecosystem of ~22 services (mail, watch, publishing, agents) without depending on a SaaS or spending my evenings on it.',
      km: 'បង្វិលប្រព័ន្ធផ្ទាល់ខ្លួនប្រហែល ២២ សេវាកម្ម (អ៊ីមែល តាមដាន ការបោះពុម្ព agents) ដោយមិនពឹងលើ SaaS ឬចំណាយពេលយប់។'
    },
    approach: {
      fr: "Un serveur Scaleway (Caddy, conteneurs, monitoring, backups, déploiement par CI uniquement) + le bot Discord Hermes et une orchestration multi-agents (OpenCode Go, MCP, skills maison, suivi des budgets et quotas).",
      en: 'A single Scaleway server (Caddy, containers, monitoring, backups, CI-only deploys) plus the Hermes Discord bot and multi-agent orchestration (OpenCode Go, MCP, custom skills, budget and quota tracking).',
      km: 'ម៉ាស៊ីន Scaleway មួយ (Caddy កុងតឺន័រ monitoring backups ដាក់ពង្រាយតាម CI តែប៉ុណ្ណោះ) + bot Discord Hermes និងការរៀបចំ agents ច្រើន (OpenCode Go, MCP, skills ផ្ទាល់ខ្លួន និងការតាមដានថវិកា/quota)។'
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
    id: 'angkor-scroll',
    name: "Lotus d'Angkor : La Traversée",
    kicker: {
      fr: 'Side-scroller 3D · prototype jouable',
      en: '3D side-scroller · playable prototype',
      km: 'ហ្គេម 3D ខាងក្រោយ · គម្រោងសាកល្បងលេងបាន'
    },
    status: 'prototype',
    problem: {
      fr: "Un side-scroller 3D chaleureux à Angkor peut-il donner envie de courir jusqu'au sanctuaire pour récolter tous les lotus ?",
      en: 'Can a warm 3D side-scroller set in Angkor make you want to run all the way to the sanctuary to collect every lotus?',
      km: 'តើហ្គេម 3D ដ៏កក់ក្តៅនៅអង្គរ អាចធ្វើឱ្យចង់រត់ទៅដល់ប្រាសាទដើម្បីប្រមូលផ្កាឈូកទាំងអស់ឬទេ?'
    },
    approach: {
      fr: 'Monde 3D WebGL fait main avec des agents de code : 44 lotus, 3 cœurs, 4 checkpoints, lever de soleil sur Angkor, commandes clavier et tactiles.',
      en: 'A WebGL 3D world hand-built with coding agents: 44 lotuses, 3 hearts, 4 checkpoints, sunrise over Angkor, keyboard and touch controls.',
      km: 'ពិភព 3D WebGL បង្កើតដោយដៃជាមួយ agents៖ ផ្កាឈូក ៤៤ ៣ បេះដូង ៤ checkpoints ថ្ងៃរះលើអង្គរ និងការគ្រប់គ្រងដោយក្តារចុច/ប៉ះ។'
    },
    stack: ['Three.js', 'WebGL', 'JavaScript', 'Game design'],
    shows: {
      fr: 'Prototyper vite une expérience 3D complète et jouable, direction artistique incluse.',
      en: 'Rapidly prototyping a complete, playable 3D experience — art direction included.',
      km: 'បង្កើតបទពិសោធន៍ 3D ពេញលេញលេងបានយ៉ាងលឿន រួមទាំងទិសដៅសិល្បៈ។'
    },
    url: 'https://angkor-scroll.chetana.fr',
    featured: true
  },
  {
    id: 'lys-coffre',
    name: 'Coffre privé — lys.chetana.fr',
    kicker: {
      fr: 'Photos & vidéos entre Paris et Phnom Penh',
      en: 'Photos & videos between Paris and Phnom Penh',
      km: 'រូបថត និងវីដេអូរវាងប៉ារីស និងភ្នំពេញ'
    },
    status: 'wip',
    problem: {
      fr: 'Partager photos et vidéos à 9 074 km de distance sans confier nos souvenirs à un cloud tiers.',
      en: 'Share photos and videos 9,074 km apart without handing our memories to a third-party cloud.',
      km: 'ចែករំលែករូបថត និងវីដេអូចម្ងាយ ៩ ០៧៤ គីឡូម៉ែត្រ ដោយមិនប្រគល់អនុស្សាវរីយ៍របស់យើងទៅឱ្យ cloud ផ្សេង។'
    },
    approach: {
      fr: "PWA SvelteKit trilingue (FR/EN/KM) auto-hébergée, stockage objet S3 pour photos et vidéos ; compagnon mobile Expo en cours — pas encore livré.",
      en: "Self-hosted trilingual SvelteKit PWA (FR/EN/KM), S3 object storage for photos and videos; Expo mobile companion in progress — not shipped yet.",
      km: 'PWA SvelteKit បីភាសា (FR/EN/KM) ស្វ័យបង្ហោះ ផ្ទុករូបថត/វីដេអូលើ S3។ កម្មវិធីទូរស័ព្ទ Expo កំពុងអភិវឌ្ឍ — មិនទាន់បញ្ចប់ទេ។'
    },
    stack: ['SvelteKit', 'S3', 'PWA', 'i18n FR/EN/KM'],
    shows: {
      fr: "Concevoir un produit complet — stockage, confidentialité, UX mobile, trilingue — et assumer ce qui n'est pas encore fini.",
      en: 'Designing a complete product — storage, privacy, mobile UX, three languages — while being clear about what is not finished yet.',
      km: 'រចនាផលិតផលពេញលេញ — ការផ្ទុក ភាពឯកជន UX ទូរស័ព្ទ និងបីភាសា — ហើយទទួលស្គាល់អ្វីដែលមិនទាន់រួច។'
    },
    url: 'https://lys.chetana.fr',
    featured: true
  },
  {
    id: 'lotus-city',
    name: 'Lotus City — Paris Noël',
    kicker: {
      fr: 'Balade 3e personne & RPG cosy · prototype',
      en: 'Third-person stroll & cosy RPG · prototype',
      km: 'ដើរលេងទស្សនៈទី៣ និង RPG កក់ក្តៅ · គម្រោងសាកល្បង'
    },
    status: 'prototype',
    problem: {
      fr: 'Et si on se promenait à Paris pendant Noël, avec Lys comme compagnon de quête ?',
      en: 'What if you could stroll through Paris at Christmas, with Lys as your quest companion?',
      km: 'តើយើងអាចដើរលេងក្នុងទីក្រុងប៉ារីសពេលបុណ្យណូអែល ជាមួយ Lys ជាដៃគូផ្សងព្រេងឬទេ?'
    },
    approach: {
      fr: 'Monde 3D Three.js, dialogues, trois vœux à retrouver, mini-combat J-RPG et contrôles tactiles.',
      en: 'Three.js 3D world, dialogue, three wishes to find, a small J-RPG battle and touch controls.',
      km: 'ពិភព 3D Three.js ការសន្ទនា បំណងប្រាថ្នាបីដែលត្រូវរក ការប្រយុទ្ធ J-RPG តូច និងការគ្រប់គ្រងដោយប៉ះ។'
    },
    stack: ['Three.js', 'WebGL', 'JavaScript', 'Narration'],
    shows: {
      fr: 'Game design, narration et 3D temps réel dans un prototype qui tient sur mobile.',
      en: 'Game design, narrative and real-time 3D in a prototype that runs on mobile.',
      km: 'Game design ការនិទានរឿង និង 3D ពេលវេលាពិតក្នុងគម្រោងសាកល្បងដែលដំណើរការលើទូរស័ព្ទ។'
    },
    url: 'https://lotus-city.chetana.fr'
  },
  {
    id: 'djust-capture',
    name: 'Capture verticale — DJUST vs les SaaS',
    kicker: {
      fr: 'Shooter arcade · pixel art',
      en: 'Arcade shooter · pixel art',
      km: 'ហ្គេមបាញ់ arcade · pixel art'
    },
    status: 'live',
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
    },
    url: 'https://djust-capture.chetana.fr'
  },
  {
    id: 'food-note',
    name: 'Food Note',
    kicker: {
      fr: 'Liste de courses partagée · PWA',
      en: 'Shared shopping list · PWA',
      km: 'បញ្ជីទិញឥវ៉ាន់រួមគ្នា · PWA'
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
    },
    url: 'https://food-note.chetana.fr'
  },
  {
    id: 'parlons',
    name: 'Parlons',
    kicker: {
      fr: 'Tuteur de français pour Lys · expérimentation IA',
      en: 'French tutor for Lys · AI experiment',
      km: 'គ្រូបង្រៀនភាសាបារាំងសម្រាប់ Lys · ការពិសោធន៍ AI'
    },
    status: 'experiment',
    problem: {
      fr: 'Un tuteur de français proactif pour Lys : corriger, expliquer, mémoriser, avec un mode dictionnaire et vocal.',
      en: 'A proactive French tutor for Lys: correct, explain, remember, with dictionary and voice modes.',
      km: 'គ្រូបង្រៀនភាសាបារាំងសកម្មសម្រាប់ Lys៖ កែ ពន្យល់ ចងចាំ ជាមួយរបៀបវចនានុក្រម និងសំឡេង។'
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
