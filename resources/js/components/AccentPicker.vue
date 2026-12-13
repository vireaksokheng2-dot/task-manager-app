<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import AccentSwatches from '@/components/AccentSwatches.vue';
import Icon from '@/components/Icon.vue';

const open = ref(false);
const root = useTemplateRef<HTMLElement>('root');
const trigger = useTemplateRef<HTMLButtonElement>('trigger');

function close(refocus = false) {
    open.value = false;
    if (refocus) trigger.value?.focus();
}
function onDocPointer(e: PointerEvent) {
    if (open.value && root.value && !root.value.contains(e.target as Node)) close();
}
function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && open.value) {
        e.stopPropagation();
        close(true);
    }
}
onMounted(() => document.addEventListener('pointerdown', onDocPointer));
onBeforeUnmount(() => document.removeEventListener('pointerdown', onDocPointer));
</script>

<template>
    <div ref="root" class="relative" @keydown="onKeydown">
        <button
            ref="trigger"
            type="button"
            class="btn btn-ghost !px-2.5"
            aria-label="Choose accent colour"
            aria-haspopup="true"
            :aria-expanded="open"
            title="Accent colour"
            @click="open = !open"
        >
            <Icon name="palette" :size="18" />
        </button>
        <div
            v-if="open"
            class="popover animate-pop-in absolute right-0 z-40 mt-2 w-64 origin-top-right p-4"
            role="dialog"
            aria-label="Accent colour"
        >
            <p class="eyebrow mb-3">Accent colour</p>
            <AccentSwatches />
            <RouterLink
                :to="{ name: 'settings', hash: '#s-personalize' }"
                class="mt-4 flex items-center gap-1.5 text-xs font-medium text-accent-700 hover:underline dark:text-accent-300"
                @click="close()"
            >
                <Icon name="sparkle" :size="13" />More ways to personalise
            </RouterLink>
        </div>
    </div>
</template>
