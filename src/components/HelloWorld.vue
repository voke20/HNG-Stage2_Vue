<template>
  <section class="hello">
    <h2>{{ msg }}</h2>
    <p>This is a starter component for the Vue version.</p>
  </section>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: {
      type: String,
      default: 'Hello'
    }
  }
}
</script>

<style scoped>
.hello {
  border: 1px solid #eaeaea;
  padding: 1rem;
  border-radius: 6px;
}
</style>
