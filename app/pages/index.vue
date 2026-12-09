<template>
  <div>
    <!-- Hero -->
    <Hero />

    <!-- Stats -->
    <div class="stats">
      <div class="stat">
        <div class="stat-number">13+</div>
        <div class="stat-label">{{ t('stat.years') }}</div>
      </div>
      <div class="stat">
        <div class="stat-number">5</div>
        <div class="stat-label">{{ t('stat.engineers') }}</div>
      </div>
      <div class="stat">
        <div class="stat-number">4+</div>
        <div class="stat-label">{{ t('stat.djust') }}</div>
      </div>
      <div class="stat">
        <div class="stat-number">50+</div>
        <div class="stat-label">Modules en prod</div>
      </div>
    </div>

    <!-- About -->
    <section id="about" class="section fade-in">
      <div class="section-label">{{ t('about.label') }}</div>
      <h2 class="section-title">{{ t('about.title') }}</h2>
      <div class="about-grid">
        <div class="about-text">
          <p><strong>{{ locale === 'fr' ? 'Je ne suis pas le manager qui regarde des dashboards.' : "I'm not the manager who stares at dashboards." }}</strong> {{ t('about.p1').replace(/^[^.]+\.\s*/, '') }}</p>
          <p v-html="t('about.p2')" />
          <p>{{ t('about.p3') }}</p>
          <p v-html="t('about.p4')" />
        </div>
        <div class="about-highlights">
          <div v-for="i in 4" :key="i" class="highlight">
            <div class="highlight-title">{{ t(`about.hl${i}.title`) }}</div>
            <div class="highlight-desc">{{ t(`about.hl${i}.desc`) }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section id="experience" class="section fade-in">
      <div class="section-label">{{ t('exp.label') }}</div>
      <h2 class="section-title">{{ t('exp.title') }}</h2>
      <Timeline v-if="experiences" :experiences="experiences" />
    </section>

    <!-- Skills -->
    <section id="skills" class="section fade-in">
      <div class="section-label">{{ t('skills.label') }}</div>
      <h2 class="section-title">{{ t('skills.title') }}</h2>
      <div class="skills-grid">
        <SkillCard title="Backend" icon="BE" :skills="skillsByCategory['Backend'] || []" />
        <SkillCard title="Cloud & Serverless" icon="CS" :skills="skillsByCategory['Cloud & Serverless'] || []" />
        <SkillCard title="Data & Infra" icon="DI" :skills="skillsByCategory['Data & Infra'] || []" />
        <SkillCard :title="t('skills.business')" icon="DM" :skills="skillsByCategory['Domaine métier'] || []" />
        <SkillCard title="Management" icon="MG" :skills="skillsByCategory['Management'] || []" />
        <SkillCard title="Frontend" icon="FE" :skills="skillsByCategory['Frontend'] || []" />
        <SkillCard title="Mobile" icon="MB" :skills="skillsByCategory['Mobile'] || []" />
        <SkillCard title="AI-Augmented Dev" icon="AI" :skills="skillsByCategory['AI-Augmented Dev'] || []" />
        <SkillCard title="Local AI Infrastructure" icon="LI" :skills="skillsByCategory['Local AI Infrastructure'] || []" />
      </div>

      <!-- AI Section -->
      <div class="ai-section">
        <h3>AI Infrastructure Engineer</h3>
        <p>{{ t('ai.p1') }}</p>
        <p>{{ t('ai.p2') }}</p>
        <div class="ai-metrics">
          <div class="ai-metric">
            <div class="ai-metric-value">63</div>
            <div class="ai-metric-label">Custom AI skills</div>
          </div>
          <div class="ai-metric">
            <div class="ai-metric-value">15</div>
            <div class="ai-metric-label">{{ t('ai.m2') }}</div>
          </div>
          <div class="ai-metric">
            <div class="ai-metric-value">6/6</div>
            <div class="ai-metric-label">{{ t('ai.m3') }}</div>
          </div>
          <div class="ai-metric">
            <div class="ai-metric-value">0</div>
            <div class="ai-metric-label">{{ t('ai.m4') }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Side Projects -->
    <section id="side-projects" class="section fade-in">
      <div class="section-label">Projets perso</div>
      <h2 class="section-title">Ce que je construis en dehors du boulot</h2>
      <div class="skills-grid">
        <div class="highlight">
          <div class="highlight-title">Parlons</div>
          <div class="highlight-desc">Assistant IA de français pour Lys — tuteur proactif, mémoire vectorisée, mode dictionnaire et vocal. Next.js, PostgreSQL pgvector, GLM.</div>
        </div>
        <div class="highlight">
          <div class="highlight-title">chetbox</div>
          <div class="highlight-desc">Serveur perso Scaleway : ~22 services, 17 containers, Caddy, monitoring, backups. Déploiement par CI uniquement.</div>
        </div>
        <div class="highlight">
          <div class="highlight-title">Chetbot</div>
          <div class="highlight-desc">Bot Discord Hermes — lecture mails, sync Moogle, publication de sites statiques. Python, Docker, Caddy.</div>
        </div>
      </div>
    </section>

    <!-- Education -->
    <section id="education" class="section fade-in">
      <div class="section-label">{{ t('edu.label') }}</div>
      <h2 class="section-title">Education</h2>
      <div class="grid-2">
        <div class="edu-card">
          <div class="edu-school">EPITECH</div>
          <div class="edu-degree">{{ t('edu.epitech') }}</div>
          <div class="edu-year">2008 - 2013 | Paris</div>
        </div>
        <div class="edu-card">
          <div class="edu-school">Beijing Jiaotong University</div>
          <div class="edu-degree">Master's degree, Computer Software Engineering</div>
          <div class="edu-year">{{ t('edu.beijing.year') }}</div>
        </div>
      </div>
      <div class="grid-2" style="margin-top: 1.5rem;">
        <div class="edu-card">
          <div class="edu-school">Takima Academy</div>
          <div class="edu-degree">Java, Angular, Spring, Hibernate, Docker, Ansible, Jenkins</div>
          <div class="edu-year">2018</div>
        </div>
        <div class="edu-card">
          <div class="edu-school">Oracle Certified Associate</div>
          <div class="edu-degree">Java SE 8 Programmer</div>
        </div>
      </div>
    </section>

    <!-- Contact (mini) -->
    <section id="contact" class="section fade-in">
      <div class="section-label">Contact</div>
      <h2 class="section-title">{{ t('contact.title') }}</h2>
      <div class="contact-grid">
        <a href="mailto:chetana.yin@gmail.com" class="contact-item">
          <span class="contact-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
          <div>
            <div class="contact-label">Email</div>
            <div class="contact-value">chetana.yin@gmail.com</div>
          </div>
        </a>
        <a href="https://www.linkedin.com/in/chetana-yin-79b36754/" target="_blank" class="contact-item">
          <span class="contact-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></span>
          <div>
            <div class="contact-label">LinkedIn</div>
            <div class="contact-value">linkedin.com/in/chetana-yin</div>
          </div>
        </a>
        <a href="tel:+33651253580" class="contact-item">
          <span class="contact-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
          <div>
            <div class="contact-label">{{ t('contact.phone') }}</div>
            <div class="contact-value">06 51 25 35 80</div>
          </div>
        </a>
        <div class="contact-item">
          <span class="contact-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
          <div>
            <div class="contact-label">{{ t('contact.location') }}</div>
            <div class="contact-value">{{ t('contact.location.value') }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { locale, t } = useLocale()

const { data: experiences } = await useFetch('/api/experiences', { default: () => [] })
const { data: skillsByCategory } = await useFetch<Record<string, Array<{ name: string; color: string }>>>('/api/skills', { default: () => ({}) })

const description = computed(() => locale.value === 'fr'
  ? "Engineering Manager & hands-on tech lead avec 13 ans d'exp\u00e9rience. Portfolio, projets et blog technique."
  : 'Engineering Manager & hands-on tech lead with 13 years of experience. Portfolio, projects and technical blog.'
)

useSeoMeta({
  title: 'Chetana YIN \u2014 Engineering Manager',
  description,
  ogTitle: 'Chetana YIN \u2014 Engineering Manager',
  ogDescription: description,
  ogType: 'website',
  twitterCard: 'summary',
  twitterTitle: 'Chetana YIN \u2014 Engineering Manager',
  twitterDescription: description
})

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
      }
    })
  }, { threshold: 0.1 })
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el))
})
</script>

<style scoped>
/* Stats */
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 4rem;
  padding: 0 2rem;
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
}

.stat {
  text-align: center;
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  background: var(--gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-label { color: var(--text-muted); font-size: 0.9rem; margin-top: 0.3rem; }

/* About */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
}

.about-text p { color: var(--text-muted); margin-bottom: 1.2rem; }
.about-text p :deep(strong) { color: var(--text); }

.about-highlights { display: grid; gap: 1rem; }

.highlight {
  padding: 1.2rem 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 10px;
  transition: all 0.3s;
}

.highlight:hover { border-color: var(--accent); transform: translateX(4px); }
.highlight-title { font-weight: 600; margin-bottom: 0.2rem; }
.highlight-desc { font-size: 0.85rem; color: var(--text-muted); }

/* Skills grid */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

/* AI section */
.ai-section {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 3rem;
  margin-top: 2rem;
}

.ai-section h3 { font-size: 1.3rem; margin-bottom: 1rem; }
.ai-section p { color: var(--text-muted); margin-bottom: 1rem; }

.ai-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.ai-metric { padding: 1rem; background: var(--bg); border-radius: 8px; text-align: center; }
.ai-metric-value { font-size: 1.5rem; font-weight: 700; color: var(--accent-light); }
.ai-metric-label { font-size: 0.8rem; color: var(--text-muted); }

/* Education */
.edu-card {
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.edu-school { font-weight: 600; font-size: 1.1rem; margin-bottom: 0.3rem; }
.edu-degree { color: var(--text-muted); font-size: 0.9rem; }
.edu-year { color: var(--text-dim); font-size: 0.85rem; margin-top: 0.5rem; }

/* Contact grid */
.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 10px;
  text-decoration: none;
  color: var(--text);
  transition: all 0.3s;
}

.contact-item:hover { border-color: var(--accent); transform: translateY(-2px); }
.contact-icon { font-size: 1.5rem; }
.contact-label { font-size: 0.8rem; color: var(--text-muted); }
.contact-value { font-size: 0.95rem; }

@media (max-width: 768px) {
  .about-grid { grid-template-columns: 1fr; }
  .stats { padding: 0 1.5rem; grid-template-columns: repeat(2, 1fr); }
  .skills-grid { grid-template-columns: 1fr; }
  .ai-section { padding: 1.5rem; }
  .ai-metrics { grid-template-columns: repeat(2, 1fr); }
  .contact-grid { grid-template-columns: 1fr; }
}
</style>
