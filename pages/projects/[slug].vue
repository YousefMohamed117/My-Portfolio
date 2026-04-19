<template>
  <div class="page-wrapper min-h-screen">
    <section class="project-page relative z-10 mx-auto max-w-4xl px-6 py-10">
      <div class="mb-8">
        <NuxtLink to="/" class="back-link group flex w-fit items-center gap-2 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
          </svg>
          Back to home
        </NuxtLink>
      </div>

      <div v-if="pending" class="status-card flex items-center justify-center py-10 backdrop-blur-sm">
        <div class="h-8 w-8 animate-spin rounded-full border-4 border-[var(--primary)] border-t-transparent"></div>
      </div>

      <div v-else-if="project" class="content-wrap rounded-xl border border-[var(--primary)]/10 bg-[var(--secondary)]/80 p-5 shadow-lg backdrop-blur-sm sm:p-8 dark:bg-[var(--secondary)]/40">
        
        <div class="mb-6 text-left">
          <h1 class="mb-2 font-['Quicksand',sans-serif] text-4xl font-bold md:text-5xl">
            {{ project.title }}
          </h1>
          <p class="font-['Quicksand',sans-serif] text-lg font-medium opacity-80">
            {{ project.category }}
          </p>
        </div>

        <div class="cover mb-6 overflow-hidden rounded-xl border border-[var(--primary)]/10 shadow-md">
          <SanityImage
            v-if="project.thumbnail?.asset?._ref"
            class="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            :asset-id="project.thumbnail.asset._ref"
            w="1400"
            h="700"
            fit="crop"
            :alt="project.title"
          />
        </div>

        <div class="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--primary)]/10 pb-6 sm:flex-row sm:items-center">
          <div class="flex flex-wrap gap-2">
            <span
              v-for="t in project.techStack"
              :key="t"
              class="rounded bg-[var(--primary)] px-2.5 py-1 font-['Quicksand',sans-serif] text-[10px] font-bold uppercase tracking-wider text-[var(--secondary)] shadow-sm"
            >
              {{ t }}
            </span>
          </div>

          <div class="flex flex-wrap items-center gap-2 font-['Quicksand',sans-serif] text-xs">
            <a
              v-if="project.liveViewUrl"
              class="link-pill shadow-sm transition-transform hover:-translate-y-0.5"
              :href="project.liveViewUrl"
              target="_blank"
              rel="noopener noreferrer"
              >Live View</a
            >
            <a
              v-if="project.mostaqlUrl"
              class="link-pill link-pill--mostaql shadow-sm transition-transform hover:-translate-y-0.5"
              :href="project.mostaqlUrl"
              target="_blank"
              rel="noopener noreferrer"
              >Mostaql</a
            >
            <a
              v-if="project.githubUrl"
              class="link-pill shadow-sm transition-transform hover:-translate-y-0.5"
              :href="project.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              >GitHub</a
            >
          </div>
        </div>

        <div class="mb-8 font-['Quicksand',sans-serif] text-left">
          <p class="text-xl font-semibold leading-relaxed opacity-95">
            {{ project.briefDescription }}
          </p>
        </div>

        <div v-if="project.detailedDescription" class="portable-text font-['Quicksand',sans-serif] text-left leading-relaxed opacity-90">
          <PortableText :value="project.detailedDescription" />
        </div>

      </div>

      <div v-else class="status-card py-10 text-center font-['Quicksand',sans-serif] text-lg font-bold backdrop-blur-sm">
        Project not found.
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import groq from "groq";
import { PortableText } from '@portabletext/vue';
import { computed } from "vue";

// This specifically fixes your height cutoff issue by dynamically overriding 
// the `body { height: 100vh }` from your index page, ONLY when viewing this project.
useHead({
  bodyAttrs: {
    style: 'height: auto !important; overflow-y: auto !important;'
  }
});

const route = useRoute();
const slug = computed(() => String(route.params.slug || route.params.id || ""));

const projectQuery = groq`*[_type == "project" && (slug.current == $slug || _id == $slug)][0] {
  _id,
  title,
  thumbnail,
  techStack,
  category,
  briefDescription,
  detailedDescription,
  liveViewUrl,
  mostaqlUrl,
  githubUrl
}`;

const { data: project, pending } = await useSanityQuery<{
  _id: string;
  title: string;
  thumbnail?: { asset?: { _ref?: string } };
  techStack: string[];
  category: string;
  briefDescription: string;
  detailedDescription?: any[]; 
  liveViewUrl?: string | null;
  mostaqlUrl?: string | null;
  githubUrl?: string | null;
} | null>(projectQuery, { slug: slug.value });

</script>

<style lang="scss" scoped>
.page-wrapper {
  /* Gives a slight background color matching your theme to hide the scroll void */
  background: var(--secondary); 
}

.project-page {
  color: var(--primary);
}

.cover {
  max-height: 480px;
}

.status-card {
  border: 1px solid rgba(var(--primary), 0.2);
  background: rgba(var(--secondary), 0.8);
  border-radius: 12px;
  padding: 14px;
}

.back-link {
  font-family: "Quicksand", sans-serif;
  font-weight: 700;
  text-decoration: none;
  color: var(--primary);
  border-bottom: 2px solid transparent;
  transition: 0.3s ease;
  &:hover {
    border-color: var(--primary);
    opacity: 0.8;
  }
}

.link-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 14px;
  border-radius: 4px;
  background: var(--secondary);
  color: var(--primary);
  border: 1px solid var(--primary);
  font-weight: 600;
  text-decoration: none;
  transition: 0.3s;
  &:hover {
    background: var(--primary);
    color: var(--secondary);
  }
}

.link-pill--mostaql {
  background: #1e8a5e;
  color: #fff;
  border-color: #1e8a5e;
  &:hover {
    background: #156645;
    color: #fff;
  }
}

/* PORTABLE TEXT RESET */
:deep(.portable-text) {
  p {
    margin-bottom: 1.25rem;
  }
  h1, h2, h3, h4 {
    color: var(--primary);
    font-weight: 700;
    line-height: 1.2;
    margin-top: 2rem;
    margin-bottom: 1rem;
  }
  h1 { font-size: 2.25rem; }
  h2 { font-size: 1.875rem; }
  h3 { font-size: 1.5rem; }
  
  ul {
    list-style-type: disc;
    padding-left: 1.5rem;
    margin-bottom: 1.25rem;
  }
  ol {
    list-style-type: decimal;
    padding-left: 1.5rem;
    margin-bottom: 1.25rem;
  }
  li {
    margin-bottom: 0.5rem;
    &::marker {
      color: var(--primary);
    }
  }
  a {
    color: #00bcd4;
    text-decoration: underline;
    text-underline-offset: 3px;
    font-weight: 600;
    transition: 0.2s;
    &:hover {
      color: #008ba3;
    }
  }
  blockquote {
    border-left: 4px solid var(--primary);
    padding-left: 1rem;
    font-style: italic;
    opacity: 0.8;
    margin-bottom: 1.25rem;
  }
}
</style>