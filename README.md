# GitHub Scout 🚀

A web application to search for GitHub users and projects, built with Vue 3, Vite, and a whole lot of magic!

## How to Start the Engine

```sh
# Step 1: Install our toolbox
pnpm install

# Step 2: Turn on the local server to see the website!
pnpm dev

# Step 3: Check spelling and grammar
pnpm lint
pnpm format
```

---

## 📝 Assignment Requirement: Understanding the Code

The assignment requires documenting a question asked to the AI about a concept and the "analogy" the AI used to explain it.

### The Question I Asked:
> "Which line of code is responsible for 'remembering' the name I typed? What does that line look like?"

### The Concept Explained: `v-model` and `ref`
To help me understand how Vue remembers the text typed into the search box without using complicated jargon like "two-way data binding" or "reactive state", my AI tutor used the following analogy:

**The Sticky Note and the Magic String:**

1. **The Sticky Note (`ref`)**:
   `const searchName = ref('')`
   The AI explained this is like grabbing a fresh, blank **Sticky Note** and writing the label "searchName" at the top of it. The `('')` part means the sticky note starts out completely empty.

2. **The Magic Connector String (`v-model`)**:
   `<input type="text" v-model="searchName">`
   The AI explained that `v-model` acts like an **invisible Magic Connector String** tying my keyboard directly to that sticky note on the screen. Whenever I type a letter into the input box, this magic string automatically writes that exact same letter onto the `searchName` sticky note in the computer's memory instantly!

### Other Analogies Used During the Project:
*   **The Postman & The Giant Library:** Used to explain making an API call (`fetch`) to GitHub to retrieve a box of data.
*   **The Light Switch (`v-if`):** Used to explain how to turn sections of the webpage ON (visible) or OFF (hidden) depending on whether a sticky note was empty or not.
*   **The Magic Teleporter Door (`<a>` tag):** Used to explain how a link opens a new tab.
*   **The Magic Copy Machine (`v-for`):** Used to explain how Vue automatically stamps out 3 picture frames for our top projects.