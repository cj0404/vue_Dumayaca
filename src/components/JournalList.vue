<script setup>
import JournalItem from './JournalItem.vue';
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  journals: Array,
});
const emit = defineEmits(['delete', 'edit']);
</script>

<template>
  <div>
    <JournalItem
      v-for="entry in journals"
      :key="entry.id"
      :entry="entry"
      @delete="emit('delete', $event)"
      @edit="emit('edit', $event)"
    />
  </div>
</template>
