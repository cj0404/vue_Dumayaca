<script>
export default {
  props: {
    modelValue: {
      type: Object,
      default: () => ({
        title: '',
        content: '',
        date: new Date().toISOString().split('T')[0],
      }),
    },
  },
  emits: ['update:modelValue', 'save'],
  methods: {
    onSubmit() {
      this.$emit('save');
    },
  },
};
</script>

<template>
  <form @submit.prevent="onSubmit" class="card p-3 shadow-sm">
    <div class="mb-3">
      <label>Title</label>
      <input
        v-model="modelValue.title"
        @input="$emit('update:modelValue', modelValue)"
        class="form-control"
        required
      />
    </div>

    <div class="mb-3">
      <label>Content</label>
      <textarea
        v-model="modelValue.content"
        @input="$emit('update:modelValue', modelValue)"
        class="form-control"
        rows="4"
        required
      ></textarea>
    </div>

    <div class="mb-3">
      <label>Date</label>
      <input
        type="date"
        v-model="modelValue.date"
        @input="$emit('update:modelValue', modelValue)"
        class="form-control"
      />
    </div>

    <button type="submit" class="btn btn-success w-100">Save Entry</button>
  </form>
</template>
