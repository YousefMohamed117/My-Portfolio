<template>
  <div class="projects text-center pt-10 pr-10 pl-10 sm:pr-20 sm:pl-20">
    <p class="title relative text-5xl sm:text-7xl">Projects</p>
    <nav class="m-auto mt-10 flex flex-wrap justify-center gap-1">
      <span
        role="button"
        tabindex="0"
        :class="{ active: selectedCategory === null }"
        @click="selectedCategory = null"
        @keydown.enter.prevent="selectedCategory = null"
        >All</span
      >
      <span
        v-for="cat in categories"
        :key="cat"
        role="button"
        tabindex="0"
        :class="{ active: selectedCategory === cat }"
        @click="selectedCategory = cat"
        @keydown.enter.prevent="selectedCategory = cat"
        >{{ cat }}</span
      >
    </nav>
    
    <div :class="{ hidden: pending }" class="project mt-10">
      <Swiper
        :modules="swiperModules"
        :slides-per-view="1"
        :space-between="20"
        :pagination="{ clickable: true }"
        :autoplay="{ delay: 3000, disableOnInteraction: false }"
        :grab-cursor="true"
        :breakpoints="{
          '768': { slidesPerView: 2, spaceBetween: 24 },
          '1024': { slidesPerView: 3, spaceBetween: 30 }
        }"
        class="projects-swiper !pb-16 !pt-4 !px-4"
      >
        <SwiperSlide
          v-for="project in filteredProjects"
          :key="project._id"
          class="h-auto"
        >
          <div class="box relative text-left h-full flex flex-col group">
            
            <NuxtLink
              :to="projectPagePath(project)"
              class="absolute inset-0 z-10"
              :aria-label="'View details for ' + project.title"
            ></NuxtLink>

            <div class="img relative z-0">
              <SanityImage
                v-if="project.thumbnail?.asset?._ref"
                class="h-full w-full object-cover"
                :asset-id="project.thumbnail.asset._ref"
                w="800"
                h="450"
                fit="crop"
                :alt="project.title"
              />
            </div>
            
            <div class="text p-4 flex flex-col flex-1 relative z-0">
              <p class="text-start text-lg font-bold">{{ project.title }}</p>
              <p
                class="mb-3 mt-1 line-clamp-2 text-start font-['Quicksand',sans-serif] text-sm opacity-90"
              >
                {{ project.briefDescription }}
              </p>
              
              <div class="icons flex flex-wrap justify-start gap-1 mb-4 mt-auto">
                <span
                  v-for="t in project.techStack"
                  :key="t"
                  class="rounded px-1.5 py-0.5 font-['Quicksand',sans-serif] text-[10px] uppercase tracking-wide"
                  >{{ t }}</span
                >
              </div>
              
              <div
                class="project-links relative z-20 mt-auto flex flex-wrap items-center justify-start gap-2 border-t border-[var(--secondary)]/20 pt-3 font-['Quicksand',sans-serif] text-xs"
              >
                <a
                  v-if="project.liveViewUrl"
                  class="link-pill"
                  :href="project.liveViewUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  >Live</a
                >
                <a
                  v-if="project.mostaqlUrl"
                  class="link-pill link-pill--mostaql"
                  :href="project.mostaqlUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  >Mostaql</a
                >
                <a
                  v-if="project.githubUrl"
                  class="link-pill"
                  :href="project.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  >GitHub</a
                >
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
    <div v-if="pending"><loader /></div>
  </div>
</template>

<script setup lang="ts">
import groq from "groq";
import { computed, ref } from "vue";
// Imported Autoplay
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// Added Autoplay to modules
const swiperModules = [Pagination, Autoplay];

const projectsQuery = groq`*[_type == "project"] | order(_createdAt desc) {
  _id,
  slug,
  title,
  thumbnail,
  techStack,
  category,
  briefDescription,
  liveViewUrl,
  mostaqlUrl,
  githubUrl
}`;

const { data: projects, pending } = await useSanityQuery<
  Array<{
    _id: string;
    slug?: { current?: string };
    title: string;
    thumbnail?: { asset?: { _ref?: string } };
    techStack: string[];
    category: string;
    briefDescription: string;
    liveViewUrl?: string | null;
    mostaqlUrl?: string | null;
    githubUrl?: string | null;
  }>
>(projectsQuery);

const selectedCategory = ref<string | null>(null);

const categories = computed(() => {
  const list = projects.value?.map((p) => p.category).filter(Boolean) ?? [];
  return [...new Set(list)].sort((a, b) => a.localeCompare(b));
});

const filteredProjects = computed(() => {
  const list = projects.value ?? [];
  if (!selectedCategory.value) return list;
  return list.filter((p) => p.category === selectedCategory.value);
});

function projectPagePath(project: { _id: string; slug?: { current?: string } }) {
  const pathId = project.slug?.current || project._id;
  return `/projects/${pathId}`;
}
</script>

<style lang="scss" scoped>
.loader {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(255, 255, 255, 0.8);
  padding: 20px;
  border-radius: 5px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 50;
}
.projects {
  nav {
    width: fit-content;
    > span {
      &:first-child {
        border-left: none;
      }
      background-color: var(--primary);
      color: var(--secondary);
      padding: 4px 18px;
      border-left: 1px solid rgb(51, 51, 51);
      cursor: pointer;
      transition: 0.3s;
      @media (max-width: 425px) {
        & {
          font-size: 12px;
          padding: 3px 12px;
        }
      }
      &:hover,
      &.active {
        background-color: rgb(51, 51, 51);
        color: #fff;
        background-color: var(--secondary);
        color: var(--primary);
      }
    }
  }
  
  :deep(.swiper-pagination-bullet) {
    background-color: var(--primary);
    opacity: 0.3;
    transition: all 0.3s ease;
  }
  :deep(.swiper-pagination-bullet-active) {
    opacity: 1;
    width: 20px;
    border-radius: 10px;
  }

  .box {
    background-color: var(--primary);
    border-radius: 8px;
    overflow: hidden;
    color: var(--secondary);
    transition: 0.3s;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05); 
    
    &:hover {
      box-shadow: #33686f 0 10px 20px -5px;
      transform: translateY(-5px);
      &:not(.zoom) {
        img {
          animation: img 1.5s alternate 2;
        }
      }
      &.zoom img {
        transform: scale(1.1);
      }
      .icons span {
        opacity: 1;
      }
      .text > p:first-child {
        letter-spacing: 1px;
      }
    }
  }
  
  .img {
    overflow: hidden;
    height: 220px; 
  }

  img {
    transition: 1s;
  }
  .icons span {
    background: var(--secondary);
    color: var(--primary);
    opacity: 0.85;
    transition: 0.3s;
  }
  .text {
    font-family: "Quicksand", sans-serif;
    transition: 0.3s;
  }
}

.link-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 5px 12px;
  border-radius: 4px;
  background: var(--secondary);
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
  transition: opacity 0.2s;
  /* Added z-index just in case to ensure hover states work */
  position: relative;
  z-index: 20;
  &:hover {
    opacity: 0.88;
  }
}
.link-pill--mostaql {
  background: #1e8a5e;
  color: #fff;
}
@media (max-width: 420px) {
  .title {
    font-size: 30px;
  }
}
@keyframes img {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(calc(-100% + 220px));
  }
}
</style>