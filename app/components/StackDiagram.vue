<script setup lang="ts">
const { t } = useI18n();

const services = computed(() => [t("diagram.cards"), t("diagram.accounting"), t("diagram.tariffs")]);

const serviceX = [24, 152, 280];
</script>

<template>
    <svg
        class="diagram"
        viewBox="0 0 400 300"
        role="img"
        :aria-label="$t('diagram.label')"
    >
        <defs>
            <marker
                id="diagram-arrow"
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
            >
                <path
                    class="diagram__arrowhead"
                    d="M0 0 8 4 0 8z"
                />
            </marker>
        </defs>

        <rect
            class="diagram__box diagram__box--accent"
            x="100"
            y="16"
            width="200"
            height="48"
            rx="8"
        />
        <text
            class="diagram__label diagram__label--strong"
            x="200"
            y="45"
        >
            {{ $t("diagram.frontend") }}
        </text>

        <line
            class="diagram__link"
            x1="200"
            y1="64"
            x2="200"
            y2="98"
            marker-end="url(#diagram-arrow)"
        />

        <rect
            class="diagram__box"
            x="120"
            y="100"
            width="160"
            height="40"
            rx="20"
        />
        <text
            class="diagram__label"
            x="200"
            y="125"
        >
            {{ $t("diagram.api") }}
        </text>

        <line
            v-for="x in serviceX"
            :key="`l${x}`"
            class="diagram__link"
            x1="200"
            y1="140"
            :x2="x + 48"
            y2="178"
            marker-end="url(#diagram-arrow)"
        />
        <template
            v-for="(name, i) in services"
            :key="name"
        >
            <rect
                class="diagram__box"
                :x="serviceX[i]"
                y="180"
                width="96"
                height="44"
                rx="6"
            />
            <text
                class="diagram__label"
                :x="(serviceX[i] ?? 0) + 48"
                y="207"
            >
                {{ name }}
            </text>
        </template>

        <rect
            class="diagram__band"
            x="24"
            y="248"
            width="352"
            height="34"
            rx="6"
        />
        <text
            class="diagram__label diagram__label--muted"
            x="200"
            y="270"
        >
            {{ $t("diagram.pipeline") }}
        </text>
    </svg>
</template>
