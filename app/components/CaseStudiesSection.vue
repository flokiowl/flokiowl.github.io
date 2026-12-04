<script setup lang="ts">
import { links } from "~/constants/links";

type CaseVisual = { kind: "diagram" } | { kind: "seats" } | { kind: "image"; src: Record<"en" | "ua", string> };

interface CaseStudy {
    id: string;
    stack: string[];
    link?: string;
    visual: CaseVisual;
}

const { locale, t, tm, rt } = useI18n();

const cases: CaseStudy[] = [
    {
        id: "bank",
        stack: ["Vue 3", "TypeScript", "Pinia", "Quasar", "GraphQL", "REST API", "GitLab CI/CD"],
        visual: { kind: "diagram" }
    },
    {
        id: "regtoevent",
        stack: ["Vue 2/3", "JavaScript", "Vuex", "Sass", "REST API"],
        link: links.regtoevent,
        visual: {
            kind: "image",
            src: { en: "/img/work/regtoevent-en.webp", ua: "/img/work/regtoevent-ua.webp" }
        }
    },
    {
        id: "seats",
        stack: ["Vue", "JavaScript", "SVG"],
        link: links.seatsDemo,
        visual: { kind: "seats" }
    }
];

const paragraphs = (id: string) => (tm(`cases.items.${id}.paragraphs`) as string[]).map((message) => rt(message));
</script>

<template>
    <section
        id="cases"
        class="section"
    >
        <h2 class="section__title">{{ t("cases.title") }}</h2>
        <div class="cases">
            <article
                v-for="item in cases"
                :id="`case-${item.id}`"
                :key="item.id"
                class="case"
            >
                <div class="case__text">
                    <h3 class="case__title">{{ t(`cases.items.${item.id}.title`) }}</h3>
                    <p class="case__context">{{ t(`cases.items.${item.id}.context`) }}</p>
                    <p
                        v-for="(paragraph, i) in paragraphs(item.id)"
                        :key="i"
                    >
                        {{ paragraph }}
                    </p>
                    <p class="case__stack">
                        <span class="visually-hidden">{{ t("cases.stack") }}: </span>
                        <span
                            v-for="tech in item.stack"
                            :key="tech"
                            class="tag"
                        >
                            {{ tech }}
                        </span>
                    </p>
                    <a
                        v-if="item.link"
                        class="case__link"
                        :href="item.link"
                        target="_blank"
                        rel="noopener"
                    >
                        {{ t(`cases.items.${item.id}.link`) }}
                    </a>
                </div>
                <div class="case__visual">
                    <img
                        v-if="item.visual.kind === 'image'"
                        :src="item.visual.src[locale]"
                        :alt="t(`cases.items.${item.id}.imageAlt`)"
                        width="640"
                        height="400"
                        loading="lazy"
                        decoding="async"
                    />
                    <SeatsEditorSketch v-else-if="item.visual.kind === 'seats'" />
                    <StackDiagram v-else />
                </div>
            </article>
        </div>
    </section>
</template>
