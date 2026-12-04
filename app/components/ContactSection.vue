<script setup lang="ts">
import { links } from "~/constants/links";
</script>

<template>
    <section
        id="contact"
        class="section"
    >
        <h2 class="section__title">{{ $t("contact.title") }}</h2>
        <div class="contact">
            <p>{{ $t("contact.text") }}</p>
            <ul class="contact__links">
                <li>
                    <a
                        :href="links.telegram"
                        target="_blank"
                        rel="noopener"
                    >
                        Telegram: @flokiowl
                    </a>
                </li>
                <li>
                    <a :href="links.emailHref">{{ links.email }}</a>
                </li>
                <li>
                    <a
                        :href="links.linkedin"
                        target="_blank"
                        rel="noopener"
                    >
                        LinkedIn
                    </a>
                </li>
                <li>
                    <a
                        :href="links.github"
                        target="_blank"
                        rel="noopener"
                    >
                        GitHub
                    </a>
                </li>
            </ul>
            <p class="muted">{{ $t("contact.location") }}</p>
        </div>
    </section>
</template>
