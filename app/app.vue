<template>
  <div>
    <a class="skip-link" href="#main">{{ t('nav.skip') }}</a>
    <Nav />
    <div class="app-content">
      <main id="main" tabindex="-1">
        <NuxtPage />
      </main>
      <Footer />
    </div>
  </div>
</template>

<script setup lang="ts">
const { locale, t } = useLocale()

useHead({
  htmlAttrs: {
    lang: () => locale.value
  }
})

useSchemaOrg([
  definePerson({
    name: 'Chetana YIN',
    jobTitle: 'Engineering Manager',
    url: 'https://chetana.fr',
    sameAs: [
      'https://www.linkedin.com/in/chetana-yin-79b36754/'
    ]
  })
])
</script>
