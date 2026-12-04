<script setup lang="ts">
const skills = [
    "Vue 3",
    "TypeScript",
    "JavaScript",
    "Pinia",
    "Vuex",
    "Nuxt",
    "Quasar",
    "GraphQL",
    "REST API",
    "HTML",
    "CSS / Sass",
    "SVG",
    "Git",
    "GitLab CI/CD"
];

const spokenLanguages = ["ukrainian", "english"];
</script>

<template>
    <section
        id="skills"
        class="section"
    >
        <h2 class="section__title">{{ $t("skills.title") }}</h2>
        <dl class="details">
            <div class="details__group">
                <dt>{{ $t("skills.tools") }}</dt>
                <dd class="details__tags">
                    <span
                        v-for="skill in skills"
                        :key="skill"
                        class="tag"
                    >
                        {{ skill }}
                    </span>
                </dd>
            </div>
            <div class="details__group">
                <dt>{{ $t("skills.education") }}</dt>
                <dd>
                    {{ $t("education.school") }}<br />
                    <span class="muted">{{ $t("education.degree") }}, {{ $t("education.period") }}</span>
                </dd>
            </div>
            <div class="details__group">
                <dt>{{ $t("skills.languages") }}</dt>
                <dd>
                    <ul class="details__list">
                        <li
                            v-for="language in spokenLanguages"
                            :key="language"
                        >
                            {{ $t(`spokenLanguages.${language}.name`) }}
                            <span class="muted">({{ $t(`spokenLanguages.${language}.level`) }})</span>
                        </li>
                    </ul>
                </dd>
            </div>
        </dl>
    </section>
</template>
