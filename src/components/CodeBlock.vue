<script setup>
import { computed } from "vue";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import css from "highlight.js/lib/languages/css";
import http from "highlight.js/lib/languages/http";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";

hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("css", css);
hljs.registerLanguage("html", xml);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("http", http);

const props = defineProps({
  code: { type: String, default: "" },
  language: { type: String, default: "javascript" },
});

const grammar = computed(() => (hljs.getLanguage(props.language || "javascript") ? props.language || "javascript" : null));
const highlighted = computed(() => (props.code && grammar.value ? hljs.highlight(props.code, { language: grammar.value }).value : ""));
</script>

<template>
  <pre v-if="code"><code v-if="!grammar">{{ code }}</code><code v-else :class="`hljs language-${grammar}`" v-html="highlighted"></code></pre>
</template>
