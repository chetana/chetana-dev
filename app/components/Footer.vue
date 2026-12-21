<template>
  <footer>
    <div>{{ t('footer.text') }} &mdash; {{ new Date().getFullYear() }}
      <NuxtLink to="/mentions-legales" class="footer-mentions">{{ t('footer.mentions') }}</NuxtLink>
    </div>
    <div class="footer-meta">
      v{{ version }}
      <span class="separator">•</span>
      <span class="commit" :title="`Commit: ${commitSha}`">{{ String(commitSha) }}</span>
      <span class="separator">•</span>
      <time :datetime="deployDate">{{ deployDateFormatted }}</time>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = useLocale()
const config = useRuntimeConfig()

const version = '1.0.0'
const commitSha = computed(() => config.public.commitSha || 'local')

// Date figée au rendu serveur puis réutilisée côté client : évite un mismatch d'hydratation.
const deployDate = useState('deploy-date', () => new Date().toISOString())
const deployDateFormatted = computed(() => new Date(deployDate.value).toLocaleDateString('fr-FR', {
  day: 'numeric',
  month: 'short',
  year: '2-digit'
}))
</script>

<style scoped>
footer {
  text-align: center;
  padding: 3rem 2rem;
  color: var(--text-dim);
  font-size: 0.85rem;
  border-top: 1px solid var(--border);
}

.footer-meta {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: var(--text-muted);
  letter-spacing: 0.02em;
}

.commit {
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 0.7rem;
  color: var(--accent-light);
  cursor: help;
}

.separator {
  margin: 0 0.35rem;
  opacity: 0.5;
}

time {
  white-space: nowrap;
}

.footer-mentions {
  color: var(--text-muted);
  text-decoration: underline;
  text-decoration-color: var(--border);
  text-underline-offset: 2px;
  transition: var(--transition);
}

.footer-mentions:hover {
  color: var(--accent-light);
  text-decoration-color: var(--accent);
}
</style>
