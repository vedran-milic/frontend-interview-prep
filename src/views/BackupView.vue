<script setup>
import { computed, ref } from "vue";
import { progress } from "../store.js";

const state = ref(progress.load());
const message = ref("");
const failed = ref(false);

const counts = computed(() => ({
  lessons: Object.keys(state.value.lessonsRead).length,
  attempts: Object.values(state.value.attempts).reduce((sum, history) => sum + history.length, 0),
  flags: Object.keys(state.value.flags).length,
}));

function download() {
  const blob = new Blob([progress.exportText()], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `interview-prep-progress-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

async function upload(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  try {
    const text = await file.text();
    if (!window.confirm("Replace the progress in this browser with the file's contents?")) return;
    state.value = progress.importText(text);
    failed.value = false;
    message.value = `Imported ${file.name}.`;
  } catch (error) {
    failed.value = true;
    message.value = error.message;
  }
}
</script>

<template>
  <section>
    <h1>Back up progress</h1>
    <p class="intro">Progress lives in this browser's localStorage. Download it as JSON to keep a copy, or to move it to another browser. Importing replaces what is saved here.</p>
    <p class="meta">Saved now: {{ counts.lessons }} lessons read, {{ counts.attempts }} finished quizzes, {{ counts.flags }} flagged questions.</p>
    <div class="actions">
      <button class="primary" type="button" @click="download">Download progress</button>
      <label class="button">
        Import from file
        <input class="visually-hidden" type="file" accept="application/json,.json" @change="upload" />
      </label>
    </div>
    <p v-if="message" :class="failed ? 'error' : 'complete'" role="status">{{ message }}</p>
  </section>
</template>
