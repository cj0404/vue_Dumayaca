<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <router-link to="/" class="navbar-brand">Daily Journal</router-link>
        <div>
          <router-link to="/" class="btn btn-outline-light me-2">Home</router-link>
          <router-link to="/add" class="btn btn-outline-success">Add Entry</router-link>
        </div>
      </div>
    </nav>

    <router-view />
  </div>
</template>

<style>
body {
  background-color: #f8f9fa;
}
</style>
