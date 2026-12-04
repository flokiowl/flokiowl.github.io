<script setup lang="ts">
const { locale, t } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const { theme, toggle } = useTheme();

const otherLocale = computed(() => (locale.value === "en" ? "ua" : "en"));
const themeLabel = computed(() => (theme.value === "dark" ? t("header.themeToLight") : t("header.themeToDark")));
</script>

<template>
    <header class="site-header">
        <div class="site-header__inner">
            <a
                class="site-header__name"
                href="#top"
                ><OwlMark />{{ $t("hero.name") }}</a
            >
            <nav
                class="site-header__nav"
                :aria-label="$t('hero.name')"
            >
                <a href="#cases">{{ $t("nav.cases") }}</a>
                <a href="#experience">{{ $t("nav.experience") }}</a>
                <a href="#projects">{{ $t("nav.projects") }}</a>
                <a href="#skills">{{ $t("nav.skills") }}</a>
                <a href="#contact">{{ $t("nav.contact") }}</a>
            </nav>
            <div class="site-header__tools">
                <NuxtLink
                    class="site-header__lang"
                    :to="switchLocalePath(otherLocale)"
                    :hreflang="otherLocale === 'ua' ? 'uk' : 'en'"
                >
                    {{ $t("header.switchLanguage") }}
                </NuxtLink>
                <button
                    class="site-header__theme"
                    type="button"
                    :aria-label="themeLabel"
                    :title="themeLabel"
                    @click="toggle"
                >
                    <svg
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                        aria-hidden="true"
                    >
                        <circle
                            cx="12"
                            cy="12"
                            r="8"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.75"
                        />
                        <path
                            d="M12 4a8 8 0 0 1 0 16z"
                            fill="currentColor"
                        />
                    </svg>
                </button>
            </div>
        </div>
    </header>
</template>
