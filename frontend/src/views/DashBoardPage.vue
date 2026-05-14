<template>
  <div class="homepage">
    Page connectée
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useRouter } from 'vue-router';

export default defineComponent({
  name: 'HomePage',
  setup() {
    const router = useRouter();
    const gotToPage = () => {
      router.push('/page');
    };
    return { gotToPage };
  }
});
</script>

<style lang="scss">

</style>
