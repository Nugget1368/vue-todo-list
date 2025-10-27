<script setup>
import TodoList from '../components/Todo/TodoList.vue';
import { reactive, ref, watch } from 'vue';

let state = reactive({
    todos: [
        { id: 1, text: 'Köpa Mjölk', done: false },
        { id: 2, text: 'Lära mig Vue', done: true },
        { id: 3, text: 'Hämta mitt spel', done: false },
    ]
})

let newTodo = ref("");


watch(state.todos, (newVal) => {
    console.log('Todos uppdaterades:', JSON.stringify(newVal, null, 2))
}, { deep: true })


const toggleTodo = (id) => {
    let todo = state.todos.find(todo => todo.id === id);
    if (todo) {
        todo.done = !todo.done;
        console.log(`${todo.text} is now ${todo.done ? 'done' : 'not done'}`);
    }
}

const addTodo = () => {
    if (newTodo.value) {
        state.todos.push({
            id: Date.now(),
            text: newTodo.value,
            done: false
        });
        newTodo.value = "";
    }
}
</script>

<template>
    <header>
        <h1>TodoPage</h1>
    </header>
    <section>
        <header>
            <h2>TodoList</h2>
        </header>
        <form @submit.prevent="addTodo">
            <div class="column">
                <label for="new-todo">New Todo</label>
                <input id="new-todo" type="text" placeholder="What needs to be done?" v-model="newTodo" />
            </div>
            <div class="row">
                <button type="submit">Add</button>
            </div>
        </form>
        <div v-if="state.todos?.[0]">
            <TodoList :todos="state.todos" @toggle="toggleTodo" />
        </div>
    </section>

</template>