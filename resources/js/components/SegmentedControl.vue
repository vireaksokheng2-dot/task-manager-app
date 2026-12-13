<script setup lang="ts" generic="T extends string">
defineProps<{ options: { value: T; label: string }[]; label: string }>();
const model = defineModel<T>({ required: true });
</script>

<template>
    <div
        class="inline-flex flex-wrap gap-0.5 rounded-xl bg-ink-200/60 p-1 dark:bg-ink-800/70"
        role="group"
        :aria-label="label"
    >
        <button
            v-for="o in options"
            :key="o.value"
            type="button"
            class="btn !h-8 !rounded-lg !px-3"
            :class="model === o.value ? 'bg-white text-ink-900 shadow-sm dark:bg-ink-600 dark:text-white' : 'btn-ghost'"
            :aria-pressed="model === o.value"
            @click="model = o.value"
        >
            {{ o.label }}
        </button>
    </div>
</template>
