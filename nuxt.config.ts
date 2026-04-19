// https://v3.nuxtjs.org/api/configuration/nuxt.config
const baseURL = process.env.NUXT_APP_BASE_URL || (process.env.NETLIFY ? "/" : "/portfolio/");

export default defineNuxtConfig({
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/color-mode",
    "@nuxtjs/sanity",
  ],
  css: ["./assets/css/normalize.css"],
  ssr: true,
  sanity: {
    projectId: process.env.NUXT_SANITY_PROJECT_ID || "8s5kq1d4",
    dataset: "production",
  },
  nitro: {
    preset: "netlify",
  },
  colorMode: {
    classSuffix: "",
    preference: "dark", // Set 'light' or 'dark' as per your preference
    fallback: "light",
  },
  tailwindcss: {
    cssPath: "~/assets/css/tailwind.css",
    configPath: "tailwind.config.js",
    exposeConfig: false,
    config: {},
    injectPosition: 0,
    viewer: true,
  },
  app: {
    baseURL,
    buildAssetsDir: "assets",
    head: {
      title: "Yousef Mohamed",
      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "/logo.png",
          sizes: "16x16",
        },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Quicksand:wght@300;500;700&display=swap",
        },

        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200",
        },
        {
          rel: "stylesheet",
          href: "https://unpkg.com/aos@2.3.1/dist/aos.css",
        },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
        },
        {
          href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@200;300;400;500;600;700;800;900&family=Montserrat:wght@300;400;500;600;700;800;900&family=Nunito:wght@200;300;400;500;600;700;800;900;1000&family=Open+Sans:wght@300;400;500;600;700;800&family=Roboto:ital,wght@0,100;0,400;0,500;0,700;0,900;1,300&family=Titillium+Web:wght@200;300;400;600;700;900&display=swap",
          rel: "stylesheet",
        },
        {
          href: "https://fonts.cdnfonts.com/css/climate-crisis",
          rel: "stylesheet",
        },
      ],
      script: [
        {
          src: "https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js",
          defer: true,
        },
        {
          src: "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.globe.min.js",
          defer: true,
        },
        {
          src: "https://unpkg.com/aos@2.3.1/dist/aos.js",
          defer: true,
        },
      ],
    },
  },
});
