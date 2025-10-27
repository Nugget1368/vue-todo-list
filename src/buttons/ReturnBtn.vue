<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

const goBack = () => {
    router.back();
}
</script>

<template>
    <button class="btn" @click="goBack"><i class="fa fa-arrow-left" aria-hidden="true"></i>⬅ Tillbaka</button>
</template>