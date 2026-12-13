<script setup lang="ts">
import Icon from '@/components/Icon.vue';
import { ACCENTS, prefs } from '@/lib/preferences';
</script>

<template>
    <div class="flex flex-wrap gap-2.5" role="group" aria-label="Accent colour">
        <button
            v-for="a in ACCENTS"
            :key="a.value"
            type="button"
            class="group/sw flex size-9 cursor-pointer items-center justify-center rounded-full text-white ring-offset-2 ring-offset-white transition hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 dark:ring-offset-ink-900 dark:focus-visible:ring-white"
            :class="prefs.accent === a.value ? 'ring-2 ring-ink-900 dark:ring-white' : ''"
            :style="{ backgroundColor: a.swatch }"
            :aria-pressed="prefs.accent === a.value"
            :aria-label="a.label"
            :title="a.label"
            @click="prefs.accent = a.value"
        >
            <Icon v-if="prefs.accent === a.value" name="check" :size="16" />
        </button>
    </div>
</template>
