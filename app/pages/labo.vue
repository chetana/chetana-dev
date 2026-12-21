<template>
  <div class="section labo-page">
    <NuxtLink to="/" class="back-link">← {{ t('labo.back') }}</NuxtLink>

    <div class="section-label">{{ t('labo.label') }}</div>
    <h1 class="section-title">{{ t('labo.title') }}</h1>
    <p class="labo-intro">{{ t('labo.pageIntro') }}</p>

    <div class="labo-page-grid">
      <LabCard
        v-for="(project, i) in projects"
        :key="project.id"
        :project="project"
        :number="String(i + 1).padStart(2, '0')"
      />
    </div>

    <div class="labo-cta">
      <p class="labo-cta-text">{{ t('labo.ctaTitle') }}</p>
      <div class="labo-cta-actions">
        <NuxtLink to="/contact" class="btn btn-primary">{{ t('labo.contactCta') }}</NuxtLink>
        <NuxtLink to="/projects" class="btn btn-outline">{{ t('nav.projects') }}</NuxtLink>
        <NuxtLink to="/blog" class="btn btn-outline">{{ t('nav.blog') }}</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { labProjects } from '~/data/lab'

const { locale, t } = useLocale()
const projects = labProjects

const descriptions: Record<string, string> = {
  fr: "Labo de Chetana YIN : orchestration d'agents IA, infra perso souveraine, jeux 3D et outils du quotidien — le problème, l'approche, la stack et ce que chaque projet démontre.",
  en: 'Chetana YIN\'s lab: AI agent orchestration, sovereign personal infrastructure, 3D games and everyday tools — the problem, the approach, the stack and what each project shows.',
  km: 'មន្ទីរពិសោធន៍របស់ Chetana YIN៖ ការរៀបចំ agents AI ហេដ្ឋារចនាសម្ព័ន្ធផ្ទាល់ខ្លួន ហ្គេម 3D និងឧបករណ៍ប្រចាំថ្ងៃ — បញ្ហា វិធីសាស្ត្រ stack និងអ្វីដែលគម្រោងនីមួយៗបង្ហាញ។'
}

const description = computed(() => descriptions[locale.value] || descriptions.fr)

useSeoMeta({
  title: 'Labo — Chetana YIN',
  description,
  ogTitle: 'Labo — Chetana YIN',
  ogDescription: description,
  ogType: 'website'
})
</script>

<style scoped>
.labo-page {
  padding-top: 6rem;
}

.back-link {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 2rem;
}

.back-link:hover {
  color: var(--accent-light);
}

.labo-page .section-title {
  margin-bottom: 1.25rem;
}

.labo-intro {
  color: var(--text-muted);
  font-size: 0.98rem;
  line-height: 1.7;
  max-width: 68ch;
  margin-bottom: 2.75rem;
}

.labo-page-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: stretch;
}

.labo-cta {
  margin-top: 3.5rem;
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.labo-cta-text {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--text);
}

.labo-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (max-width: 900px) {
  .labo-page-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .labo-page {
    padding-top: calc(var(--mobile-bar-height, 56px) + 2rem);
  }
  .labo-cta {
    padding: 1.5rem;
  }
  .labo-cta-actions {
    width: 100%;
  }
  .labo-cta-actions .btn {
    flex: 1 1 auto;
    justify-content: center;
  }
}
</style>
