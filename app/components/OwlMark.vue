<template>
    <!-- A small owl for "flokiowl". Blinks when its link is hovered. -->
    <svg
        class="owl"
        viewBox="0 0 32 32"
        width="28"
        height="28"
        aria-hidden="true"
    >
        <path
            class="owl__body"
            d="M6.5 13 7.6 3.8l5.2 5c2.2-.8 4.2-.8 6.4 0l5.2-5L25.5 13c1.6 9.4-3.4 15.6-9.5 15.6S4.9 22.4 6.5 13Z"
        />
        <g class="owl__eyes">
            <circle
                class="owl__eye"
                cx="11.6"
                cy="15"
                r="4.3"
            />
            <circle
                class="owl__eye"
                cx="20.4"
                cy="15"
                r="4.3"
            />
            <circle
                class="owl__pupil"
                cx="12.2"
                cy="15.4"
                r="1.9"
            />
            <circle
                class="owl__pupil"
                cx="19.8"
                cy="15.4"
                r="1.9"
            />
        </g>
        <path
            class="owl__beak"
            d="M14.6 19.2h2.8L16 21.9Z"
        />
    </svg>
</template>
