<script setup lang="ts">
import { priorityDots, priorityLabels } from '@/lib/ui';
import type { TaskPriority } from '@/types';

defineProps<{ priority: TaskPriority }>();
</script>

<template>
    <span
        class="inline-flex items-center gap-1.5 rounded-full bg-ink-100 px-2 py-0.5 text-xs font-medium text-ink-700 dark:bg-ink-800 dark:text-ink-200"
    >
        <span
            class="size-2 rounded-full ring-2 ring-white dark:ring-ink-800"
            :class="priorityDots[priority]"
            aria-hidden="true"
        />
        {{ priorityLabels[priority] }}
    </span>
</template>
