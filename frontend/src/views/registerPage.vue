

<template>
  <div class="homepage">
    <header>
      <div class="left side"></div>
      <div class="right side">
        <div class="title"><img src="./../assets/video.png" alt="" height="50px">
          <h1 class="title">Créer un compte</h1>
        </div>
        <p class="subtitle">Pour accéder au contenu du site, il faut créer un compte</p>
        <div class="application">
          <button @click="goToHomePage">Accueil</button>
        </div>
        <div class="content">
<form @submit.prevent="handleRegister">
      <div>
        <label>Email :</label>
        <input type="email" v-model="email" required />
      </div>
      <div>
        <label>Mot de passe :</label>
        <input type="password" v-model="password" required />
      </div>
      <div>
        <label>Confirmer le mot de passe :</label>
        <input type="password" v-model="confirmPassword" required />
      </div>
      <button type="submit">S'inscrire</button>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">{{ success }}</p>
    </form>
  <button @click="goToLogin">Se connecter</button>

        </div>
      </div>
    </header>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import api from "../services/Api"; // Axios avec interceptor
import { useRouter } from "vue-router";

export default defineComponent({
  name: "RegisterView",
  setup() {
    const email = ref("");
    const password = ref("");
    const confirmPassword = ref("");
    const error = ref("");
    const success = ref("");

      const router = useRouter();
    const goToLogin = () => {
      router.push('/login')
    }
    const goToHomePage = () => {
      router.push('/')
    }
    const handleRegister = async () => {
      if (password.value !== confirmPassword.value) {
        error.value = "Les mots de passe ne correspondent pas.";
        return;
      }

      try {
        const response = await api.post("/api/users/register", {
          email: email.value,
          password: password.value,
        });
        console.log(response)
        success.value = "Compte créé avec succès ! Vous pouvez vous connecter.";
        error.value = "";
      } catch (err: any) {
        error.value = err.response?.data?.message || "Erreur lors de l'inscription.";
        success.value = "";
      }
    };

    return { email, password, confirmPassword, error, success, handleRegister,goToLogin, goToHomePage };
  },
});
</script>

<style scoped>
</style>