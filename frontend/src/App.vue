
<template>
  <div id="app">
    <nav>
      <router-link to="/">Accueil</router-link> |
      <router-link to="/register">S'inscrire</router-link> |
      <router-link to="/login">Se connecter</router-link> |
      <router-link to="/logout">Se déconnecter</router-link>
    </nav>
    <hr />
    <!-- Affiche la vue en fonction de la route -->
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App"
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  margin-top: 40px;
}

nav {
  margin-bottom: 20px;
}

nav a {
  text-decoration: none;
  color: #42b983;
  font-weight: bold;
}

nav a.router-link-exact-active {
  color: #35495e;
}
</style>
