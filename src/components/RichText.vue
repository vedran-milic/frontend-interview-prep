<script setup>
import { computed } from "vue";
import { splitInlineCode } from "../inlineCode.js";

const props = defineProps({
  text: { type: String, default: "" },
});

const parts = computed(() => splitInlineCode(props.text).filter((part) => part.text.length > 0));
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <code v-if="part.code">{{ part.text }}</code>
    <template v-else>{{ part.text }}</template>
  </template>
</template>
