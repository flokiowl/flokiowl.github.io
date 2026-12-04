<script setup lang="ts">
const { t } = useI18n();
const localeHead = useLocaleHead({ seo: true });

useHead(() => ({
    title: t("meta.title"),
    htmlAttrs: localeHead.value.htmlAttrs,
    link: localeHead.value.link,
    meta: [
        ...(localeHead.value.meta ?? []),
        { name: "description", content: t("meta.description") },
        { property: "og:title", content: t("meta.title") },
        { property: "og:description", content: t("meta.description") },
        { property: "og:type", content: "website" },
        { property: "og:image", content: "https://flokiowl.github.io/img/photo.jpg" }
    ]
}));
</script>

<template>
    <div id="top">
        <SiteHeader />

        <main class="page">
            <HeroSection />
            <CaseStudiesSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
        </main>

        <SiteFooter />
    </div>
</template>
