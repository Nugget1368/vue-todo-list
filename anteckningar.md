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

- `deep`, säger åt oss att inte bara bevaka _listan med Todos_ utan **även** värdena i vardera objekt. Det innebär att en `console.log` kommer skrivas ut både när **listan förändras** men **även** om en property hos ett objekt gör det, exempelvis om propertyn `done` ändras från `false` till `true`.

Vi skulle exempelvis kunna skicka ett uppdatering till localStorage varje gång som en _todos_ värde uppdateras.

## :star: Routing

Vi kan använda `routing` i Vue precis som i React, i detta fall använder vi `vue-router` och vi kan installera detta genom att köra `npm install vue-router` i **terminalen**.

```
npm install vue-router
```

### Konfiguera Routes

Vi kan nu skapa ett separat JS-script för att **konfigurera våra routes**. Vi skapar `configureRoutes.js`.

Vi börjar med att **Importera** `createRouter` och `createWebHistory`.

```js
import { createRouter, createWebHistory } from "vue-router";
```

Därefter behöver vi **importera** de sidor vi vill navigera mellan.

```js
import TodoPage from "../pages/TodoPage.vue";
import OtherPage from "../pages/OtherPage.vue";
```

Vi kan nu **bygga** vår **Router** med `createRouter()`.

```js
const router = createRouter({
  // Configure History
  history: createWebHistory(),
  routes: [
    // Configure Routes
    { path: "/", component: TodoPage },
    { path: "/other", component: OtherPage },
  ],
});

export default router;
```

Slutligen behöver vi **implementera** vår nya **Router** i `main.js` med attributet `use(router)`.

```js
import router from "./routes/configureRoutes.js";
createApp(App).use(router).mount("#app");
```

### Routerview

Vi kan nu börja använda våra **routes**, vi tar oss till `App.vue` för att implemmentera `routerview`.

```jsx
<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
  <main>
    <RouterView />
  </main>
</template>
```

- `RouterView`: Här kommer den **valda vyn** att visas.

Låt oss skapa en **navbar** för att navigera mellan två vyer, vi använder oss av `RouterLink`.

```jsx
<script setup>
  import {(RouterView, RouterLink)} from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/other">Other</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>
```

Vi kan nu **navigera** mellan **Todo-sidan** och **"otherPage"**.

### Dynamiska Routes

Precis som i react kan vi använda oss av **Dynamiska Routes** och hantera parametrar i vår URL. I följande exempel kommer vi göra en **enkel** lösning där vi väljer en _todo_ från _Todo-listan_ och visar upp den i en ny _Detaljerad Vy_ med hjälp av URL:ens parametrar.

Låt oss skapa en **Ny Route** i `configureRoutes.js`.

```js
import TodoDetail from "../components/Todo/TodoDetail.vue";
```

```js
const router = createRouter({
  // Configure History
  history: createWebHistory(),
  routes: [
    // Configure Routes
    { path: "/todo/:id", component: TodoDetail, props: true },
  ],
});
```

- `props: true`, säger tillåter routen att hantera eventuella properties.

I _Todo-listan_ lägger vi till en `RouterLink` som går till detaljsidan med hjälp av den valda parametern.

```jsx
<RouterLink :to="'/todo/' + todo.id">Details</RouterLink>
```

**Hela lösningen i `TodoList.vue`:**

```jsx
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
```

I `TodoDetail.vue` så kan vi använda våra `props` som vanligt.

```jsx
<script setup>const props = defineProps(['id']);</script>
```

Därefter kan vi nå vårt id i `props.id`. I vanliga fall hade vi gjort ett `api-anrop`, hämtat från store eller liknande men i detta korta exempel så använder vi id:et för att hämta rätt _todo_ ifrån en hårdkodad lista.

```jsx
<script setup>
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
```

Och vi kan nu skriva ut informationen om vår _valda todo_ i `<template>`:

```jsx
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
```

### Navigera tillbaka

Vi kan även navigera tillbaks till tidigare Route med hjälp av `useRouter`.

VI börjar med att **importera**:

```jsx
<script setup>
  import {useRouter} from 'vue-router'; const router = useRouter();
</script>
```

Vi kan därefter använda `back()` eller `router.go(-1)` för att backa i navigationen.

**Exempel 1:**

```jsx
<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

const goBack = () => {
    router.back();
}
</script>
```

**Exempel 2:**

```jsx
<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

const goBack = () => {
    router.go(-1);
}
</script>
```

### Best Practices - Named Routes

Att använda sig av _strängar_ kan orsaka problem som exempelvis vid _felstavningar_, speciellt i takt med att applikationen växer. Vi kan använda oss av **Named Routes** för att istället använda oss av _sträng-konstanter_ när vi navigerar.

Vi skapar sträng-konstanter i form av _ENUMS_.

```js
// routeConstants.js
export const ROUTE_NAMES = {
  HOME: "home",
  ABOUT: "about",
  LOGIN: "login",
  PROFILE: "profile",
};
```

Vi kan **dessutom** tilldela vardera _route_ sitt egna **namn**, detta gör att vi senare kan _uppdatera_ URL:en utan att riskera att vår applikation _går sönder_. Eftersom vi använder oss av routens namn och inte dess url i koden.

```js
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/home", name: "home", component: homeView },
    { path: "/about", name: "about", component: aboutView },
    { path: "/login", name: "login", component: loginView },
    {
      path: "/profile/:id",
      name: "profile",
      component: profileView,
      props: true,
    },
  ],
});
```

När vi nu vill navigera till en sida kan vi skriva:

```js
import {HOME, ABOUT, LOGIN, PROFILE} from "./routeConstants.js"
import { useRouter } from 'vue-router';
const router = useRouter();

const Login = () =>{
  if(true){
    router.push({name: PROFILE, params {id: 4}})
  }
}

```

**TODO: Titta på Store och Api-anrop**
