<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
    <footer class="site-footer">
        <p>{{ $t("footer", { year }) }}</p>
    </footer>
</template>
