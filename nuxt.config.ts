const gtmId = "GTM-M4FJNJ8";

export default defineNuxtConfig({
    compatibilityDate: "2026-12-01",
    devtools: { enabled: false },
    modules: ["@nuxtjs/i18n"],
    css: ["~/assets/css/main.css"],

    app: {
        head: {
            charset: "utf-8",
            viewport: "width=device-width, initial-scale=1",
            link: [
                { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon.png" },
                { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
                { rel: "preconnect", href: "https://fonts.googleapis.com" },
                { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
                {
                    rel: "stylesheet",
                    href: "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;700&display=swap"
                }
            ],
            script: [
                // Apply the saved theme before first paint to avoid a flash.
                {
                    innerHTML:
                        "try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}"
                },
                {
                    innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','${gtmId}');`
                }
            ]
        }
    },

    i18n: {
        locales: [
            { code: "en", language: "en-US", name: "English", file: "en.json" },
            { code: "ua", language: "uk-UA", name: "Українська", file: "ua.json" }
        ],
        defaultLocale: "en",
        strategy: "prefix_except_default",
        detectBrowserLanguage: false,
        baseUrl: "https://flokiowl.github.io"
    },

    hooks: {
        // Резюме лежать в assets, але браузеру не треба префетчити PDF на кожній сторінці.
        "build:manifest": (manifest) => {
            for (const entry of Object.values(manifest)) {
                if (entry.assets) entry.assets = entry.assets.filter((asset) => !asset.endsWith(".pdf"));
            }
        }
    },

    nitro: {
        prerender: { routes: ["/", "/ua"], crawlLinks: true }
    }
});
