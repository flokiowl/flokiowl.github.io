<script setup lang="ts">
import { links } from "~/constants/links";

interface Job {
    id: string;
    company: string;
    url?: string;
}

const jobs: Job[] = [
    { id: "ornament", company: "Ornament Soft Solutions" },
    { id: "regtoevent", company: "RegToEvent", url: links.regtoevent },
    { id: "softpro", company: "SOFTPRO", url: links.softpro }
];
</script>

<template>
    <section
        id="experience"
        class="section"
    >
        <h2 class="section__title">{{ $t("experience.title") }}</h2>
        <ol class="timeline">
            <li
                v-for="job in jobs"
                :key="job.id"
                class="timeline__item"
            >
                <p class="timeline__period">{{ $t(`experience.jobs.${job.id}.period`) }}</p>
                <div>
                    <p class="timeline__role">
                        {{ $t(`experience.jobs.${job.id}.role`) }},
                        <a
                            v-if="job.url"
                            :href="job.url"
                            target="_blank"
                            rel="noopener"
                        >
                            {{ job.company }}
                        </a>
                        <template v-else>{{ job.company }}</template>
                    </p>
                    <p class="muted">{{ $t(`experience.jobs.${job.id}.line`) }}</p>
                </div>
            </li>
        </ol>
    </section>
</template>
