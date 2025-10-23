<script setup>
import { ref, onMounted } from 'vue';
import { getJournals, deleteJournal } from '../services/journalService';
import JournalList from '../components/JournalList.vue';
import { useRouter } from 'vue-router';

const journals = ref([]);
const quote = ref('');
const router = useRouter();

const loadData = () => (journals.value = getJournals());
const remove = (id) => {
  deleteJournal(id);
  loadData();
};
const edit = (id) => router.push(`/edit/${id}`);

onMounted(async () => {
  loadData();
  const res = await fetch('https://api.quotable.io/random');
  const data = await res.json();
  quote.value = data.content;
});
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-3">🌞 Daily Journal</h2>
    <blockquote class="blockquote">{{ quote }}</blockquote>

    <button class="btn btn-primary my-3" @click="$router.push('/add')">Add New</button>

    <JournalList
      v-if="journals.length"
      :journals="journals"
      @delete="remove"
      @edit="edit"
    />

    <div v-else class="alert alert-info mt-3">No journal entries yet.</div>
  </div>
</template>
