<script setup>
import { ref, onMounted } from 'vue';
import { getJournals, updateJournal } from '/home/user4/vueSfinal_Dumayaca/src/services/JournalService.vue';
import { useRoute, useRouter } from 'vue-router';
import JournalForm from '../components/JournalForm.vue';

const route = useRoute();
const router = useRouter();
const entry = ref({});

onMounted(() => {
  const found = getJournals().find((j) => j.id == route.params.id);
  if (found) entry.value = found;
});

const update = () => {
  updateJournal(entry.value);
  router.push('/');
};
</script>

<template>
  <div class="container mt-4">
    <h3>Edit Journal</h3>
    <JournalForm v-if="entry" v-model="entry" @save="update" />
  </div>
</template>
