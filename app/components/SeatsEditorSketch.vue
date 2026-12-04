<script setup lang="ts">
// A drawn impression of the seat map editor: a grid canvas with a block of rows,
// a curved row, a round table and an active selection. Replace with a real
// screenshot once one is available.
const block: { x: number; y: number }[] = [];
for (let r = 0; r < 4; r++) {
    for (let i = 0; i < 9; i++) block.push({ x: 70 + i * 18, y: 92 + r * 18 });
}

const curve: { x: number; y: number }[] = [];
for (let i = 0; i < 11; i++) {
    const a = -0.55 + i * 0.11;
    curve.push({ x: +(160 + 150 * Math.sin(a)).toFixed(1), y: +(-2 + 210 * Math.cos(a)).toFixed(1) });
}

const chairs = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return { x: +(318 + 30 * Math.cos(a)).toFixed(1), y: +(116 + 30 * Math.sin(a)).toFixed(1) };
});

const tools = [0, 1, 2, 3, 4, 5];
</script>

<template>
    <svg
        class="sketch"
        viewBox="0 0 400 260"
        aria-hidden="true"
    >
        <defs>
            <pattern
                id="sketch-grid"
                width="18"
                height="18"
                patternUnits="userSpaceOnUse"
            >
                <path
                    class="sketch__grid"
                    d="M18 0H0V18"
                    fill="none"
                />
            </pattern>
        </defs>
        <rect
            class="sketch__canvas"
            x="0"
            y="0"
            width="400"
            height="260"
        />
        <rect
            x="36"
            y="0"
            width="364"
            height="260"
            fill="url(#sketch-grid)"
        />

        <rect
            class="sketch__toolbar"
            x="0"
            y="0"
            width="36"
            height="260"
        />
        <rect
            v-for="t in tools"
            :key="t"
            class="sketch__tool"
            :class="{ 'is-active': t === 2 }"
            x="9"
            :y="14 + t * 30"
            width="18"
            height="18"
            rx="4"
        />

        <rect
            class="sketch__stage"
            x="120"
            y="24"
            width="160"
            height="14"
            rx="7"
        />

        <rect
            class="sketch__selection"
            x="58"
            y="80"
            width="168"
            height="78"
            rx="3"
        />
        <circle
            v-for="(s, i) in block"
            :key="`b${i}`"
            class="sketch__seat is-selected"
            :cx="s.x"
            :cy="s.y"
            r="6"
        />

        <circle
            v-for="(s, i) in curve"
            :key="`c${i}`"
            class="sketch__seat"
            :cx="s.x"
            :cy="s.y"
            r="6"
        />

        <circle
            class="sketch__table"
            cx="318"
            cy="116"
            r="17"
        />
        <circle
            v-for="(s, i) in chairs"
            :key="`t${i}`"
            class="sketch__seat"
            :cx="s.x"
            :cy="s.y"
            r="6"
        />
    </svg>
</template>
