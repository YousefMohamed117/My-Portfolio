<template>
  <div class="home relative z-10 xl:left-1/4 left-1/3 top-">
    <div class="title xl:text-8xl">
      <div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="100">
        <p class="text-2xl sm">Hi, I'm</p>
      </div>
      <div
        class="name"
        data-aos="fade-down"
        data-aos-duration="1000"
        data-aos-delay="300"
      >
        <p class="-ml-2 letter">Y</p>
        <p class="">ousef</p>
      </div>
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
        <p class="">a Frontend</p>
      </div>
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
        <p class="dev">Developer</p>
      </div>
    </div>

    <div class="images">
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src="/html-5.svg" alt="" />
        </div>
      </div>
      <div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src=" /css3.svg" alt="" />
        </div>
      </div>
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src=" /js.svg" alt="" />
        </div>
      </div>
      
      
      <div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src=" /tailwind.png" alt="" />
        </div>
      </div>
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src=" /vue.svg" alt="" />
        </div>
      </div>
      
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src=" /nuxt.svg" alt="" />
        </div>
      </div>
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src=" /react.svg" alt="" />
        </div>
      </div>
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src=" /supabase.png" alt="" />
        </div>
      </div>
      <div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src=" /fb.svg" alt="" />
        </div>
      </div>
      <a
        href="https://github.com"
        target="_blank"
        class="img"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="900"
      >
        <img v-if="$colorMode.value == 'light'" src=" /github.png" alt="" />
        <img v-else src=" /github-mark.png" alt="" />
      </a>
      <div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900">
        <div class="img">
          <img src="/c.svg" alt="" />
        </div>
      </div>
    </div>

    <div
      v-if="reviews?.length"
      class="home-reviews mx-auto w-full max-w-5xl px-4 pb-8 pt-4 sm:px-6"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-delay="1000"
    >
      <Swiper
        :modules="swiperModules"
        :slides-per-view="1"
        :space-between="20"
        :pagination="{ clickable: true }"
        :autoplay="{ delay: 3000, disableOnInteraction: false }"
        :breakpoints="{
          '768': { slidesPerView: 2, spaceBetween: 24 }
        }"
        class="reviews-swiper !pb-10 !pt-2"
      >
        <SwiperSlide v-for="item in reviews" :key="item._id" class="h-auto">
          <div class="review-card group relative flex h-full min-h-[160px] flex-col justify-between overflow-hidden rounded-2xl bg-[var(--secondary)]/95 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-[var(--primary)] dark:border-[var(--primary)]/15 hover:border-[var(--primary)] dark:hover:border-[var(--primary)]/30 dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)] dark:bg-[var(--secondary)]/90">
            
            <svg class="absolute -right-2 -top-2 z-0 h-16 w-16 text-[var(--primary)] opacity-[0.06] dark:opacity-[0.03] transition-all duration-500 group-hover:-rotate-12 group-hover:scale-110" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <div class="relative z-10 mb-4 flex-1">
              <p class="font-['Quicksand',sans-serif] text-sm leading-snug text-[var(--primary)]/80 italic line-clamp-3 overflow-hidden text-ellipsis" :title="item.reviewText">
                "{{ item.reviewText }}"
              </p>
            </div>

            <div class="relative z-10 mt-auto flex items-center justify-between border-t border-[var(--primary)]/10 pt-3">
              <div>
                <p class="font-['Quicksand',sans-serif] text-base font-bold tracking-tight text-[var(--primary)]">
                  {{ item.reviewerName }}
                </p>
                <div class="mt-0.5">
                  <a
                    v-if="item.platformLink"
                    :href="item.platformLink"
                    class="group/link inline-flex items-center gap-1 font-['Quicksand',sans-serif] text-[10px] font-bold uppercase tracking-wider text-[#00bcd4] transition-colors hover:text-[#2b4a69]"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ item.freelancingPlatform }}
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <span v-else class="font-['Quicksand',sans-serif] text-[10px] font-bold uppercase tracking-wider text-[var(--primary)]/50">
                    {{ item.freelancingPlatform }}
                  </span>
                </div>
              </div>
              
              <div class="h-1 w-6 rounded-full bg-gradient-to-r from-[#2b4a69] to-[#00bcd4] opacity-50 transition-opacity group-hover:opacity-100"></div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </div>
</template>

<script setup lang="ts">
import groq from "groq";
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const swiperModules = [Pagination, Autoplay];

const reviewsQuery = groq`*[_type == "review"] | order(_createdAt desc) {
  _id,
  reviewerName,
  reviewText,
  freelancingPlatform,
  platformLink
}`;

const { data: reviews } = await useSanityQuery<
  Array<{
    _id: string;
    reviewerName: string;
    reviewText: string;
    freelancingPlatform: string;
    platformLink: string;
  }>
>(reviewsQuery);
</script>

<style lang="scss" scoped>
body {
  .home {
    padding-top:20px;
    top: 10%;
    width: 984px;
    max-width: 100%;
  }
}

.images {
  margin-top: 50px;
  margin-bottom: 40px;
  display: flex;
  flex-wrap: wrap;
}

.img {
  background: var(--primary);
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  transition: 0.3s;
  &:hover {
    transform: scale(1.3);
    margin: 0 12px;
  }
}
img {
  width: 76.25%;
  max-width: 100%;
  display: inline-block;
}

.title p {
  transition: 0.3s;
  letter-spacing: -2px;
  cursor: pointer;
  &:hover {
    letter-spacing: 10px;
  }
}

.title .letter + p {
  margin-left: -18px;
  &:hover {
    margin-left: -6px;
    letter-spacing: 10px;
  }
}

.name {
  display: flex;
}
.letter {
  background: linear-gradient(90deg, #2b4a69, #00bcd4, #607d8b);
  -webkit-background-clip: text; 
  color: transparent; 
  &:hover + p {
    letter-spacing: 10px;
  }
}

/* Premium Swiper Pagination Styling */
:deep(.swiper-pagination-bullet) {
  width: 6px;
  height: 6px;
  background-color: var(--primary);
  opacity: 0.15;
  border-radius: 50px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  margin: 0 4px !important;
}

:deep(.swiper-pagination-bullet:hover) {
  opacity: 0.4;
}

:deep(.swiper-pagination-bullet-active) {
  width: 20px; 
  opacity: 1;
  background: linear-gradient(90deg, #2b4a69, #00bcd4);
  box-shadow: 0 2px 10px rgba(0, 188, 212, 0.3);
}

@media (max-width: 1280px) {
  .images {
    width: 60%;
    justify-content: center;
  }
  .title {
    font-size: 84px;
  }
}
@media (max-width: 991px) {
  .home {
    left: 30%;
  }
  .title {
    font-size: 69px;
  }
  .img {
    height: 68px;
    width: 68px;
    &:hover {
      transform: scale(1.2);
      margin: 0 8px;
    }
  }
  .title p.dev:hover {
    letter-spacing: 1px;
  }
}
@media (max-width: 767px) {
  body .home {
    width: initial;
    margin: 0 auto;
    left: 0;
  }
  .title {
    text-align: center;
  }
  .name {
    justify-content: center;
  }
  .images {
    margin: 30px auto; 
  }
}
@media (max-width: 576px) {
  .title {
    font-size: 50px;
    padding: 0 20px;
  }
  .title .letter + p {
    margin-left: -8px;
  }
  .images {
    width: 80%;
  }
  .img {
    width: 55px;
    height: 55px;
  }
}
@media (max-width: 420px) {
  .title p {
    font-size: 40px;
  }
  .title p.sm {
    font-size: 16px;
  }
}
</style>