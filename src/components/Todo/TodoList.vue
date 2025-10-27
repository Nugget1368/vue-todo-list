<script setup>
import { RouterLink } from 'vue-router';
defineProps({
    todos: {
        type: Array,
        required: true
    }
})

let emit = defineEmits(['toggle']);

</script>

<template>
    <ul>
        <li v-for="todo in todos" :key="todo.id">
            <div>
                <input type="checkbox" :id="'todo-check-' + todo.id" :checked="todo.done" @change="emit('toggle', todo.id)" />
                <label :for="'todo-check-' + todo.id">
                    {{ todo.text }}
                </label>
            </div>
            <div>
                <RouterLink :to="'/todo/' + todo.id">Details</RouterLink>
            </div>
        </li>
    </ul>
</template>