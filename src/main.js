import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import HomeView from "./views/HomeView.vue";
import ModuleView from "./views/ModuleView.vue";
import LessonView from "./views/LessonView.vue";
import QuizView from "./views/QuizView.vue";
import ResultsView from "./views/ResultsView.vue";
import ReviewView from "./views/ReviewView.vue";
import SearchView from "./views/SearchView.vue";
import FlagsView from "./views/FlagsView.vue";
import BackupView from "./views/BackupView.vue";
import "highlight.js/styles/github-dark.css";
import "./styles.css";

const routes = [
  { path: "/", component: HomeView },
  { path: "/search", component: SearchView },
  { path: "/flags", component: FlagsView },
  { path: "/backup", component: BackupView },
  { path: "/modules/:moduleId", component: ModuleView },
  { path: "/modules/:moduleId/lessons/:lessonId", component: LessonView },
  { path: "/modules/:moduleId/quiz", component: QuizView },
  { path: "/modules/:moduleId/results/:attemptId", component: ResultsView },
  { path: "/modules/:moduleId/review/:attemptId", component: ReviewView },
];

if (import.meta.env.DEV) {
  routes.push({
    path: "/modules/:moduleId/bank",
    component: () => import("./views/BankView.vue"),
  });
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

createApp(App).use(router).mount("#app");
