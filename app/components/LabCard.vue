<template>
  <article class="lab-card" :class="[`status-${project.status}`, { compact }]">
    <header class="lab-card-head">
      <span class="lab-num" aria-hidden="true">{{ number }}</span>
      <span class="lab-status" :class="`status-${project.status}`">
        <span class="status-dot" aria-hidden="true"></span>{{ statusLabel }}
      </span>
    </header>

    <div class="lab-card-title">
      <p class="lab-kicker">{{ l(project.kicker) }}</p>
      <h3>{{ project.name }}</h3>
    </div>

    <dl class="lab-facts">
      <div>
        <dt>{{ t('labo.problem') }}</dt>
        <dd>{{ l(project.problem) }}</dd>
      </div>
      <div v-if="!compact">
        <dt>{{ t('labo.approach') }}</dt>
        <dd>{{ l(project.approach) }}</dd>
      </div>
    </dl>

    <div class="tags" :aria-label="t('labo.stack')">
      <span v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</span>
    </div>

    <p class="lab-shows">
      <span class="lab-shows-label">{{ t('labo.shows') }}</span>
      {{ l(project.shows) }}
    </p>

    <footer v-if="project.url || project.blogSlug" class="lab-card-foot">
      <a v-if="project.url" :href="project.url" target="_blank" rel="noopener" class="lab-link">
        {{ project.urlLabel ? l(project.urlLabel) : t('labo.visit') }}
        <span aria-hidden="true">↗</span>
      </a>
      <NuxtLink v-if="project.blogSlug" :to="`/blog/${project.blogSlug}`" class="lab-link secondary">
        {{ t('labo.readPost') }}
        <span aria-hidden="true">→</span>
      </NuxtLink>
    </footer>
  </article>
</template>

<script setup lang="ts">
import type { LabProject, Localized } from '~/data/lab'

const props = defineProps<{
  project: LabProject
  number: string
  compact?: boolean
}>()

const { locale, t } = useLocale()

function l(value: Localized): string {
  return value[locale.value] || value.fr
}

const statusLabel = computed(() => t(`labo.status.${props.project.status}`))
</script>

<style scoped>
.lab-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.75rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
  height: 100%;
  min-width: 0;
}

.lab-card:hover,
.lab-card:focus-within {
  border-color: rgba(13, 148, 136, 0.4);
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.lab-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.lab-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-dim);
  letter-spacing: 0.08em;
}

.lab-status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--accent-light);
  background: rgba(13, 148, 136, 0.08);
  border: 1px solid rgba(13, 148, 136, 0.2);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex: none;
}

.lab-status.status-prototype,
.lab-status.status-wip {
  color: #92400e;
  background: rgba(180, 83, 9, 0.08);
  border-color: rgba(180, 83, 9, 0.22);
}

.lab-status.status-experiment {
  color: #525252;
  background: rgba(82, 82, 82, 0.06);
  border-color: rgba(82, 82, 82, 0.18);
}

.lab-kicker {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent-light);
  letter-spacing: 0.01em;
  margin-bottom: 0.35rem;
}

.lab-card h3 {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1.4rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--text);
}

.lab-facts {
  display: grid;
  gap: 0.85rem;
  margin: 0;
}

.lab-facts dt {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.66rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-dim);
  margin-bottom: 0.2rem;
}

.lab-facts dd {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-muted);
}

.lab-shows {
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--text);
  padding: 0.75rem 0.9rem;
  background: rgba(13, 148, 136, 0.055);
  border-left: 2px solid var(--accent);
  border-radius: 0 8px 8px 0;
}

.lab-shows-label {
  display: block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.64rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent-light);
  margin-bottom: 0.2rem;
}

.lab-card-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  margin-top: auto;
  padding-top: 0.25rem;
}

.lab-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-light);
  min-height: 32px;
}

.lab-link:hover {
  color: var(--accent);
}

.lab-link.secondary {
  color: var(--text-muted);
  font-weight: 500;
}

.lab-link.secondary:hover {
  color: var(--accent-light);
}

@media (max-width: 480px) {
  .lab-card {
    padding: 1.35rem;
  }
  .lab-card h3 {
    font-size: 1.28rem;
  }
}
</style>
