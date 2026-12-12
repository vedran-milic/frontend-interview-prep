<template>
  <div class="shell">
    <header class="bar">
      <router-link class="brand" to="/">Interview prep</router-link>
      <nav class="nav" aria-label="Main">
        <router-link to="/search">Search</router-link>
        <router-link to="/flags">Flags</router-link>
        <router-link to="/backup">Back up</router-link>
      </nav>
    </header>
    <router-view />
  </div>
</template>
