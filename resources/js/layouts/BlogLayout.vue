<script setup lang="ts">
import {Link} from "@inertiajs/vue3";
import writerRoutes from "@/routes/writer"

</script>

<template>
    <header>
        <Link :href="writerRoutes.index().url">Writer Dashboard</Link>
    </header>
    <main>

    </main>
</template>

<style scoped>

</style>
