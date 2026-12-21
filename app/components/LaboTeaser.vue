<template>
  <section id="labo" class="section fade-in">
    <div class="section-label">{{ t('labo.label') }}</div>
    <div class="labo-head">
      <h2 class="section-title">{{ t('labo.title') }}</h2>
      <p class="labo-sub">{{ t('labo.subtitle') }}</p>
    </div>

    <div class="labo-grid">
      <LabCard
        v-for="(project, i) in projects"
        :key="project.id"
        :project="project"
        :number="String(i + 1).padStart(2, '0')"
        compact
      />
    </div>

    <div class="labo-actions">
      <NuxtLink to="/labo" class="btn btn-primary">{{ t('labo.cta') }} →</NuxtLink>
      <NuxtLink to="/blog" class="btn btn-outline">{{ t('labo.blogCta') }}</NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { featuredLabProjects } from '~/data/lab'

const { t } = useLocale()
const projects = featuredLabProjects
</script>

<style scoped>
.labo-head {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 1rem 2.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}

.labo-head .section-title {
  margin-bottom: 0;
}

.labo-sub {
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.65;
}

.labo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: stretch;
}

.labo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-top: 2.25rem;
}

@media (max-width: 1024px) {
  .labo-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}

@media (max-width: 768px) {
  .labo-head {
    grid-template-columns: 1fr;
    align-items: start;
  }
  .labo-grid {
    grid-template-columns: 1fr;
  }
  .labo-actions .btn {
    flex: 1 1 auto;
    justify-content: center;
  }
}
</style>
