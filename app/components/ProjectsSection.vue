<script setup lang="ts">
import { links } from "~/constants/links";

interface Project {
    id: string;
    name: string;
    url: string;
    image: Record<"en" | "ua", string>;
}

const { locale } = useI18n();

const projects: Project[] = [
    {
        id: "websli",
        name: "Websli",
        url: links.websli,
        image: { en: "/img/work/websli-en.webp", ua: "/img/work/websli-ua.webp" }
    },
    {
        id: "lmska",
        name: "LMSka",
        url: links.lmska,
        image: { en: "/img/work/lmska-en.webp", ua: "/img/work/lmska-ua.webp" }
    },
    {
        id: "eConstruction",
        name: "E-construction",
        url: links.eConstruction,
        image: { en: "/img/work/e-construction.png", ua: "/img/work/e-construction.png" }
    }
];
</script>

<template>
    <section
        id="projects"
        class="section"
    >
        <h2 class="section__title">{{ $t("projects.title") }}</h2>
        <ul class="projects">
            <li
                v-for="project in projects"
                :key="project.id"
                class="project"
            >
                <img
                    class="project__image"
                    :src="project.image[locale]"
                    :alt="project.name"
                    width="640"
                    height="400"
                    loading="lazy"
                    decoding="async"
                />
                <div class="project__text">
                    <h3 class="project__name">{{ project.name }}</h3>
                    <p>{{ $t(`projects.items.${project.id}.description`) }}</p>
                    <a
                        class="project__link"
                        :href="project.url"
                        target="_blank"
                        rel="noopener"
                    >
                        {{ $t("projects.open") }}<span class="visually-hidden">: {{ project.name }}</span>
                    </a>
                </div>
            </li>
        </ul>
    </section>
</template>
