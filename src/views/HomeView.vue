<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { levelStatus, moduleSummary, modules, modulesByGroup } from "../content/index.js";
import { progress } from "../store.js";
import { LEVELS, levelLabel } from "../quiz.js";

const state = ref(progress.load());
let stop = () => {};
onMounted(() => {
  stop = progress.subscribe((next) => {
    state.value = next;
  });
});
onUnmounted(() => stop());

function summary(module) {
  return moduleSummary(module, state.value);
}
</script>

<template>
  <section>
    <h1>Frontend interview track</h1>
    <p class="intro">{{ modules.length }} modules, each with lessons and a quiz of eight questions at Senior, Staff, and Lead. A level is passed when its latest attempt is at least 80 percent. Lessons and answers cite their sources.</p>
    <div v-for="section in modulesByGroup()" :key="section.group" class="group">
      <h2 class="group-title">{{ section.group }}</h2>
      <div class="cards">
        <router-link v-for="module in section.modules" :key="module.id" class="card" :to="`/modules/${module.id}`">
          <h3>{{ module.title }}</h3>
          <p>{{ module.summary }}</p>
          <p class="meta">
            {{ summary(module).read }}/{{ summary(module).total }} lessons read
            <template v-for="level in LEVELS" :key="level">
              · {{ levelLabel(level) }} <span :class="{ complete: summary(module).levels[level].passed }">{{ levelStatus(summary(module).levels[level]) }}</span>
            </template>
          </p>
        </router-link>
      </div>
    </div>
  </section>
</template>
