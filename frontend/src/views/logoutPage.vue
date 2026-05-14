 <template>
    <p>Déconnexion en cours...</p>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from './../stores/authStore';

const router = useRouter();
const authStore = useAuthStore();

onMounted(() => {
    authStore.clearToken();
    router.push('/login');
});
</script>

