# VUE :rocket:

## :star: Hantering av States

I Vue verkar detta ske automatiskt genom att använda antingen `ref` eller `reactive` när vi deklarerar ett state.

> - `ref(x)`, används för 1 värde av exempelvis string eller number.
> - `reactive`, används för objekt med flera reaktiva värden.

```js
import { ref } from "vue";

const count = ref(0);
console.log(count); // 0
count++; // 1
```

### State Management

Vill man hantera globala states, liknande _redux_ i React, så kan skapa en _store_ med hjälp av `reactive`.

```js
import { reactive } from "vue";

export const store = reactive({
  count: 0,
  increment() {
    this.count++;
  },
});
```

> Man kan öka värdet på _count_ genom att exempelvis skriva `store.count++`, men bäst practice är att ha en metod som utför detta.

Vi kan referrera till count som följande:

```vue
<template>
  <button @click="store.increment()">From B: {{ store.count }}</button>
</template>
```

## :star: Loopar

Vill vi loopa ut något i en lista gör vi som följande:

Vi börjar med att skapa en _state-lista_, detta går att göra på lite olika sätt men ifall att vi vill **ha fler** **states** än bara **todos** så vill vi använda reactive. Annars hade detta kunnat göras **med ref också**.

```vue
<script setup>
import { reactive } from "vue";

const state = reactive({
  todos: [
    { id: 1, text: "Köpa mjölk", done: false },
    { id: 2, text: "Koda Vue-app", done: true },
    { id: 3, text: "Läsa bok", done: false },
  ],
});
</script>
```

I Template:

```vue
<template>
  <ul>
    <li v-for="todo in state.todos" :key="todo.id">
      <input
        type="checkbox"
        :id="'todo-check-' + todo.id"
        :checked="todo.done"
      />
      <label :for="'todo-check-' + todo.id">
        {{ todo.text }}
      </label>
    </li>
  </ul>
</template>
```

- `v-for="todo in todos"` → loopar igenom listan.
- `:key="todo.id"` → unikt id för att Vue ska kunna hantera rendering effektivt.
- `:style="{ textDecoration: todo.done ? 'line-through' : 'none' }"` → stryker över texten om den är

## :family: Children & Props

Vi kan bryta ut föregående exempel så att listan med todos istället laddas i en parent (TodoPage) och förs ner till ett Child (TodoList) som property.

Vi skapar `TodoPage.vue` och för över arrayen dit.

```vue
<script setup>
import TodoList from "../components/Todo/TodoList.vue";
import { reactive } from "vue";
let state = reactive({
  todos: [
    { id: 1, text: "Köpa Mjölk", done: false },
    { id: 2, text: "Lära mig Vue", done: true },
    { id: 3, text: "Hämta mitt spel", done: false },
  ],
});
</script>
```

Vi importerar `TodoList` och renderar den i vår `<Template>`:

```vue
<template>
  <header>
    <h1>TodoPage</h1>
  </header>
  <section>
    <header>
      <h2>TodoList</h2>
    </header>
    <TodoList :todos="state.todos" />
  </section>
</template>
```

> På liknande sätt som tidigare så kan vi referrera till vår Property **'todos'** genom attributet `:todos="värde"`.

I `TodoList` måste vi nu definiera vilka properties vi **Förväntar oss** komma in i kompnenten, samt **hur dessa ser ut**. Vad har de för typ? Är de **nödvändiga** för att komponenten ska fungera?

```vue
<script setup>
defineProps({
  todos: {
    type: Array,
    required: true,
  },
});
</script>
```

> Vi förväntar oss Propertyn **Todos** som ska vara av typen **Array** och den **är nödvändig** för att `TodoList` ska laddas på korrekt sätt. Vi kommer alltså få ett felmeddelande om vi försöker rendera `TodoList` om någon av dessa krav ej är uppfyllda.

Vi kan nu ladda våra Todos som tidigare i `TodoList`.

### Förändra värden hos ett childs props

De props som vi nu tagit in ifrån vår parent är **readOnly-kopior**, vilket innebär att vi inte kommer kunna förändra värdet på de i childet (TodoListan), utan detta måste ske i Parenten (TodoPage). Detta kommer vi nu göra genom att skapa metoden i parenten och därefter föra ner metoden som en property i childet. **Detta kallas för en** **Emitter**.

Vi skapar en metod `toggleTodo(id)` i vår parents `<script>`-tagg

```js
const toggleTodo = (id) => {
  let todo = state.todos.find((todo) => todo.id === id);
  if (todo) {
    todo.done = !todo.done;
    console.log(`${todo.text} is now ${todo.done ? "done" : "not done"}`);
  }
};
```

Vi för in metoden i childet:

```vue
<TodoList :todos="state.todos" @toggle="toggleTodo" />
```

I childet ska vi nu **Definera vår Emitter**:

```vue
<script setup>
let emit = defineEmits(["toggle"]);
</script>
```

Och vi kan nu göra så att funktionen körs varje gång som värdet på checkboxen uppdateras:

```vue
<template>
  <input
    type="checkbox"
    :id="'todo-check-' + todo.id"
    :checked="todo.done"
    @change="emit('toggle', todo.id)"
  />
</template>
```

- `@change`, samma som ett vanligt onchange-attribut.
- `emit("metodnamn", parameter)`, Här väljer vi metod samt eventuella paremtrar som medföljer.

Respektive objekt i listan bör nu uppdateras när vi trycker på checkboxen.

### Formulär - Lägg till Todo

Nu vill vi lägga till en ny Todo genom ett Form, vi börjar med att skapa en `ref` för todo.

```vue
<script>
import { reactive, ref } from "vue";

let newTodo = ref("");
</script>
```

Därefter skapar vi vår metod `addTodo`.

```vue
<script>
const addTodo = () => {
  if (newTodo.value) {
    state.todos.push({
      id: Date.now(),
      text: newTodo.value,
      done: false,
    });
    newTodo.value = "";
  }
};
</script>
```

> Förutsatt att vår `ref` `newTodo` inte är tom, så vill vi skapa ett nytt objekt med id, text och status som vi lägger till i listan `todos`.

Vi kan nu skapa ett formulär dit vi kopplar vår nya funktion.

```vue
<template>
  <form @submit.prevent="addTodo">
    <label for="new-todo">New Todo</label>
    <input
      id="new-todo"
      type="text"
      placeholder="What needs to be done?"
      v-model="newTodo"
    />
    <button type="submit">Add</button>
  </form>
</template>
```

- `@submit.prevent`, vanligtvis när man använder formulär brukar man vilja använda sig av exempelvis `e.preventDefault` som man kör i _onsubmit-metoden_. I Vue kan vi istället göra detta direkt i `<form>`-taggen. `@submit.prevent="metod"`
- `v-model`, en av de mest centrala attributen när det kommer till användar-input. Detta är en s.k **Two-way-binder** vilket innebär att det bundna värdet kommer uppdateras automatiskt antingen genom input-fältet eller bakifrån på ett annat ställe, t.ex genom en uppdatering från ett api. I detta fall binder vi input-fältet till vår `ref` `newTodo`.

**Bygg vidare - v-model i komponenter!**

### Null-check

Vi kan använda `v-if="state"` för att _'checka'_ ett state i vår `<template>`. I exemplet kollar vi ifall att vår _todo-lista_ faktiskt är en lista som kan skrivas ut.

```vue
<template>
  <div v-if="state.todos?.[0]">
    <!-- Skriv ut listan t.ex -->
  </div>
</template>
```

## :eyes: Bevaka States - Watch

Vi kan **bevaka** states med hjälp av `watch`, för att följa och ha koll på om ett värde ändras i ett state.

```js
// Import
import { watch } from "vue";
```

I exemplet vill vi skriva ut en konsol-logg varje gång en förändring förs i listan `todos`.

```js
<script>
watch(state.todos, (newVal) => {
    console.log('Todos uppdaterades:', JSON.stringify(newVal, null, 2))
}, { deep: true })
</script>
```
- `deep`, säger åt oss att inte bara bevaka *listan med Todos* utan **även** värdena i vardera objekt. Det innebär att en `console.log` kommer skrivas ut både när **listan förändras** men **även** om en property hos ett objekt gör det, exempelvis om propertyn `done` ändras från `false` till `true`.

