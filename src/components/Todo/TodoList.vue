<script setup>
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
        </li>
    </ul>
</template>