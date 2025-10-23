<script setup>
import { defineEmits, defineProps } from 'vue';
const emit = defineEmits(['delete', 'edit']);
const props = defineProps({
  entry: Object,
});
</script>

<template>
  <div
    class="card mb-3"
    :class="{ 'border-success': entry.date === new Date().toISOString().split('T')[0] }"
  >
    <div class="card-body">
      <h5 class="card-title">{{ entry.title }}</h5>
      <p class="card-text">{{ entry.content }}</p>
      <p><small>{{ entry.date }}</small></p>
      <button class="btn btn-warning btn-sm me-2" @click="emit('edit', entry.id)">
        Edit
      </button>
      <button class="btn btn-danger btn-sm" @click="emit('delete', entry.id)">
        Delete
      </button>
    </div>
  </div>
</template>
