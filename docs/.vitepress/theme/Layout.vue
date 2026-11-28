<script setup lang="ts">
// Default layout plus a band that tells readers they are in the Advanced part.
import DefaultTheme from "vitepress/theme";
import { useRoute } from "vitepress";
import { computed } from "vue";
import Rich from "./components/Rich.vue";
import { useI18n } from "./lib/i18n";

const route = useRoute();
const { t, to } = useI18n();
const advanced = computed(() => /\/(advanced|reference)\//.test(route.path));
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <p v-if="advanced" class="advanced-band">
        <Rich :text="t('advanced.band')">
          <template #1="{ text }"><a :href="to('/studio')">{{ text }}</a></template>
        </Rich>
      </p>
    </template>
  </DefaultTheme.Layout>
</template>
