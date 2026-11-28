<script setup lang="ts">
// A translated sentence with marked parts: "Read <1>the guide</1> first." The text of each
// <n>…</n> goes to the slot named n, which draws it (a link, <i>, <kbd>, <code>), so a
// translation can move the marked part anywhere in the sentence.
import { computed } from "vue";

const props = defineProps<{ text: string }>();

const parts = computed(() =>
  props.text.split(/(<\d+>.*?<\/\d+>)/).map((part) => {
    const m = /^<(\d+)>(.*?)<\/\1>$/.exec(part);
    return m ? { slot: m[1], text: m[2] } : { slot: null, text: part };
  }),
);
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <slot v-if="part.slot" :name="part.slot" :text="part.text" />
    <template v-else>{{ part.text }}</template>
  </template>
</template>
