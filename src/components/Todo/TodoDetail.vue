<script setup>
import { reactive } from 'vue';
const props = defineProps(['id']);


let state = reactive({
    todos: [
        { id: 1, header: 'Köpa Mjölk', text: 'Köpa Mjölk', done: false },
        { id: 2, header: 'Lära mig Vue', text: 'Lära mig Vue', done: true },
        { id: 3, header: 'Hämta mitt spel', text: 'Hämta mitt spel', done: false },
    ]
})

let todo = state.todos.filter((todo) => todo.id == props.id)[0];
</script>

<template>
    <section v-if="todo">
        <header>
            <h1>{{ todo.header }}</h1>
            <h2>{{ todo.done ? 'Done' : 'Not done' }}</h2>
        </header>
        <article>
            <p>{{ todo.text }}</p>
        </article>
    </section>

</template>