<template>
  <!-- ── Sidebar (desktop always visible, mobile slide-in) ── -->
  <aside id="site-sidebar" class="sidebar" :class="{ open: mobileOpen }">
    <div class="sidebar-header">
      <NuxtLink to="/" class="logo" @click="mobileOpen = false">CY</NuxtLink>
      <p class="logo-sub">Chetana YIN</p>
    </div>

    <nav class="sidebar-nav" :aria-label="t('nav.aria')">
      <a href="/#about"      class="nav-link" :class="{ 'scrollspy-active': activeSection === 'about' }"      @click.prevent="scrollToSection('about')">{{ t('nav.about') }}</a>
      <a href="/#experience" class="nav-link" :class="{ 'scrollspy-active': activeSection === 'experience' }" @click.prevent="scrollToSection('experience')">{{ t('nav.experience') }}</a>
      <a href="/#skills"     class="nav-link" :class="{ 'scrollspy-active': activeSection === 'skills' }"     @click.prevent="scrollToSection('skills')">{{ t('nav.skills') }}</a>
      <NuxtLink to="/labo"   class="nav-link" @click="mobileOpen = false">{{ t('nav.labo') }}</NuxtLink>
      <a href="/#education"  class="nav-link" :class="{ 'scrollspy-active': activeSection === 'education' }"  @click.prevent="scrollToSection('education')">{{ t('nav.education') }}</a>
      <NuxtLink to="/projects"  class="nav-link" @click="mobileOpen = false">{{ t('nav.projects') }}</NuxtLink>
      <NuxtLink to="/blog"      class="nav-link" @click="mobileOpen = false">{{ t('nav.blog') }}</NuxtLink>
      <NuxtLink to="/contact"  class="nav-link" @click="mobileOpen = false">{{ t('nav.contact') }}</NuxtLink>
    </nav>

    <div class="sidebar-footer">
      <button class="lang-btn" @click="toggleLocale">
        {{ locale === 'fr' ? 'EN' : locale === 'en' ? 'ខ្មែរ' : 'FR' }}
      </button>
    </div>
  </aside>

  <!-- ── Mobile overlay ── -->
  <Transition name="fade">
    <div v-if="mobileOpen" class="overlay" @click="mobileOpen = false" />
  </Transition>

  <!-- ── Mobile top bar ── -->
  <header class="mobile-bar">
    <NuxtLink to="/" class="logo">CY</NuxtLink>
    <button
      class="burger"
      :class="{ open: mobileOpen }"
      :aria-expanded="mobileOpen"
      aria-controls="site-sidebar"
      aria-label="Menu"
      @click="mobileOpen = !mobileOpen"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  </header>
</template>

<script setup lang="ts">
const { locale, t, toggleLocale } = useLocale()
const mobileOpen = ref(false)
const route = useRoute()
const router = useRouter()

const sectionIds = ['about', 'experience', 'skills', 'education'] as const
const activeSection = ref<string>('')

function updateActiveSection() {
  if (route.path !== '/') { activeSection.value = ''; return }
  const offset = 120
  let current = sectionIds[0] as string
  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (!el) continue
    if (el.getBoundingClientRect().top <= offset) current = id
  }
  activeSection.value = current
}

function scrollToSection(id: string) {
  mobileOpen.value = false
  if (route.path === '/') {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  } else {
    router.push(`/#${id}`)
  }
}

onMounted(() => {
  window.addEventListener('scroll', updateActiveSection, { passive: true })
  updateActiveSection()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveSection)
})

watch(() => route.path, () => nextTick(updateActiveSection))
watch(() => route.fullPath, () => { mobileOpen.value = false })

watch(mobileOpen, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? 'hidden' : ''
})

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && mobileOpen.value) mobileOpen.value = false
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<style scoped>
/* ─── Sidebar ──────────────────────────────────────────────────────────── */
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: var(--sidebar-width, 220px);
  display: flex;
  flex-direction: column;
  background: var(--bg);
  border-right: 1px solid var(--border);
  z-index: 100;
  transition: transform 0.32s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

/* ─── Header (logo area) ────────────────────────────────────────────────── */
.sidebar-header {
  padding: 2rem 1.5rem 1.75rem;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.logo {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  background: var(--gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-decoration: none;
  line-height: 1;
}

.logo-sub {
  font-size: 0.72rem;
  color: var(--text-dim);
  margin-top: 0.4rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* ─── Nav links ─────────────────────────────────────────────────────────── */
.sidebar-nav {
  flex: 1;
  padding: 1.25rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  overflow-y: auto;
}

.nav-link {
  display: block;
  padding: 0.6rem 0.75rem;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 10px;
  border-left: 2px solid transparent;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.15s ease;
  white-space: nowrap;
}

.nav-link:hover {
  color: var(--text);
  background: rgba(13, 148, 136, 0.08);
  border-left-color: rgba(13, 148, 136, 0.45);
  transform: translateX(2px);
}

.nav-link.router-link-active,
.nav-link.scrollspy-active {
  color: var(--accent-light);
  background: rgba(13, 148, 136, 0.11);
  border-left-color: var(--accent);
  font-weight: 700;
}

/* ─── Footer (lang toggle) ──────────────────────────────────────────────── */
.sidebar-footer {
  padding: 1.25rem 1.5rem;
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.lang-btn {
  background: transparent;
  color: var(--accent-light);
  border: 1.5px solid var(--accent);
  border-radius: 20px;
  padding: 0.35rem 1rem;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  letter-spacing: 0.06em;
}

.lang-btn:hover {
  background: var(--accent);
  color: #fff;
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(13,148,136,0.3);
}

/* ─── Mobile top bar ────────────────────────────────────────────────────── */
.mobile-bar {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--mobile-bar-height, 56px);
  z-index: 150;
  padding: 0 1.25rem;
  align-items: center;
  justify-content: space-between;
  background: rgba(245, 242, 236, 0.94);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
}

/* ─── Animated burger ───────────────────────────────────────────────────── */
.burger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 36px;
  height: 36px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  transition: background 0.2s;
}

.burger:hover { background: rgba(13, 148, 136, 0.1); }

.burger span {
  display: block;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s, width 0.3s;
}

.burger span:nth-child(1) { width: 20px; }
.burger span:nth-child(2) { width: 14px; margin-left: auto; }
.burger span:nth-child(3) { width: 20px; }

.burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.burger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* ─── Mobile overlay ────────────────────────────────────────────────────── */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.38);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  z-index: 120;
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* ─── Responsive ────────────────────────────────────────────────────────── */
@media (max-width: 768px) {
  .sidebar {
    width: min(280px, 85vw);
    transform: translateX(-110%);
    visibility: hidden;
    z-index: 200;
    box-shadow: 6px 0 32px rgba(0, 0, 0, 0.12);
    transition: transform 0.32s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.32s;
  }

  .sidebar.open {
    transform: translateX(0);
    visibility: visible;
  }

  .nav-link {
    padding: 0.78rem 0.85rem;
    font-size: 0.92rem;
  }

  .lang-btn {
    min-height: 44px;
    padding: 0.5rem 1.1rem;
  }

  .mobile-bar {
    display: flex;
  }
}
</style>
