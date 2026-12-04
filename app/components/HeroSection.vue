<script setup lang="ts">
import { links } from "~/constants/links";

import cvEn from "~/assets/cv/en.pdf?url";
import cvUa from "~/assets/cv/ua.pdf?url";

const { locale } = useI18n();

const cvByLocale = {
    en: { href: cvEn, fileName: "Andrii-Holub-CV-EN.pdf" },
    ua: { href: cvUa, fileName: "Andrii-Holub-CV-UA.pdf" }
};

const cv = computed(() => cvByLocale[locale.value]);
</script>

<template>
    <section class="hero">
        <div class="hero__text">
            <h1 class="hero__name">{{ $t("hero.name") }}</h1>
            <p class="hero__role">{{ $t("hero.role") }}</p>
            <p class="hero__lead">{{ $t("hero.lead") }}</p>
            <div class="hero__actions">
                <a
                    class="button button--primary"
                    :href="cv.href"
                    :download="cv.fileName"
                >
                    {{ $t("hero.downloadCv") }}
                </a>
                <a
                    class="button"
                    :href="links.telegram"
                    target="_blank"
                    rel="noopener"
                >
                    {{ $t("hero.telegram") }}
                </a>
            </div>
        </div>
        <img
            class="hero__photo"
            src="/img/photo.jpg"
            :alt="$t('hero.name')"
            width="1000"
            height="939"
            fetchpriority="high"
        />
    </section>
</template>
