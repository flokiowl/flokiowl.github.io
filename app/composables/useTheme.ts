type Theme = "light" | "dark";

export function useTheme() {
    const theme = useState<Theme | null>("theme", () => null);

    function current(): Theme {
        if (theme.value) return theme.value;
        const saved = document.documentElement.dataset.theme;
        if (saved === "dark" || saved === "light") return saved;
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    function toggle() {
        const next: Theme = current() === "dark" ? "light" : "dark";
        theme.value = next;
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem("theme", next);
        } catch {
            // Storage can be unavailable in private mode; the theme still applies for this visit.
        }
    }

    onMounted(() => {
        theme.value = current();
    });

    return { theme, toggle };
}
