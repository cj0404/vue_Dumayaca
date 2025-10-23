<script>
import JournalForm from '../components/JournalForm.vue';
import { saveJournal } from '../services/journalService';

export default {
  components: { JournalForm },
  data() {
    return {
      entry: {
        title: '',
        content: '',
        date: new Date().toISOString().split('T')[0],
      },
    };
  },
  methods: {
    saveEntry() {
      this.entry.id = Date.now();
      saveJournal(this.entry);
      this.$router.push('/');
    },
  },
};
</script>

<template>
  <div class="container mt-4">
    <h3>Add New Journal</h3>
    <JournalForm v-model="entry" @save="saveEntry" />
  </div>
</template>
