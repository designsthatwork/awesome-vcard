import tailwindcss from "@tailwindcss/vite";
import { getCommonSettingsSync } from "./lib/consultants";
import { SITE_URL } from "./lib/site-url";

const rawBaseUrl = process.env.BASE_URL;
const appBaseUrl = rawBaseUrl && /^https?:\/\//i.test(rawBaseUrl)
  ? '/'
  : rawBaseUrl;

const commonSettings = getCommonSettingsSync(process.cwd());

export default defineNuxtConfig({
  site: {
    name: commonSettings.branding.name,
    url: SITE_URL,
    trailingSlash: true,
  },
  linkChecker: {
    skipInspections: ['no-uppercase-chars'],
  },
  sitemap: {
    exclude: [
      '/scan',
      '/scan/',
      '/zh-sg/scan',
      '/zh-sg/scan/',
      '/**/scan',
      '/**/scan/',
    ],
  },
  app: {
    baseURL: appBaseUrl,
    head: {
      title: commonSettings.seo.title,
      titleTemplate: '%s',
      meta: [
        {
          name: 'google-site-verification',
          content: ''
        },
        {
          name: 'description',
          content: commonSettings.seo.description
        },
        {
          name: 'robots',
          content: 'index, follow'
        },
        {
          'http-equiv': 'x-ua-compatible',
          content: 'ie=edge'
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1.0'
        },
        {
          name: 'theme-color',
          content: commonSettings.colors.primary
        }
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '512x512',
          href: '/favicon.png',
        },
        // Preload critical fonts
        {
          rel: 'preload',
          href: '/fonts/google-sans-v67-latin-regular.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          href: '/fonts/google-sans-v67-latin-600.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          href: '/fonts/google-sans-v67-latin-700.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
      ],
    },
  },

  modules: [
    '@nuxt/devtools',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@nuxtjs/i18n',
    './modules/consultant-generator',
    '@nuxt/scripts',
  ],

  css: [
    '~/assets/css/tailwind.css',
  ],

  i18n: {
    locales: [
      {
        code: 'en-sg',
        language: 'en-SG',
        name: 'English',
        file: 'en-SG.json'
      },
      {
        code: 'zh-sg',
        language: 'zh-SG',
        name: '简体中文',
        file: 'zh-SG.json'
      }
    ],
    defaultLocale: 'en-sg',
    baseUrl: SITE_URL,
    langDir: './',
    strategy: 'prefix_except_default',
    compilation: {
      strictMessage: false,
    },
  },

  scripts: {
    registry: {
      googleAnalytics: {
        id: 'G-0000000000',
      }
    }
  },

  vite: {
    plugins: [
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      tailwindcss() as any,
    ],
    resolve: {},
    assetsInclude: ['**/*.mdx'],
    css: {},
  },

   nitro: {
    // NOTE: now that Nuxt 4 uses an app directory import routes for Nitro need to be configured specifically
    alias: {},
    prerender: {
      // i18n localizes the `/zh-sg` redirect route into `/zh-sg/zh-sg`;
      // those are not real pages and should not be written to the output.
      ignore: ['/zh-sg/zh-sg', '/zh-sg/zh-sg/scan', '/zh-sg/sitemap.xml'],
    },
  },

    devtools: {
        enabled: true,
    },

  
  devServer: {
    port: 8080,
    host: 'localhost',
  },

  compatibilityDate: '2024-12-05',

  // The consultant directory lives at the site root (`/` and `/zh-sg/`). The
  // old `/consultant/` directory URLs redirect there. There is no "default
  // consultant" anymore, so the legacy `/scan` URLs are not redirected and
  // simply 404. The matching Netlify 301s in netlify.toml make sure the
  // directory redirects are real HTTP redirects.
  routeRules: {
    '/consultant': { redirect: { to: '/', statusCode: 301 } },
    '/consultant/': { redirect: { to: '/', statusCode: 301 } },
    '/zh-sg/consultant': { redirect: { to: '/zh-sg/', statusCode: 301 } },
    '/zh-sg/consultant/': { redirect: { to: '/zh-sg/', statusCode: 301 } },
    '/consultant/**': { prerender: true },
  },

  image: {
    format: ['webp', 'avif'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    },
    quality: 75,
    densities: [1, 2],
  },
});