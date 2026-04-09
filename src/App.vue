<script setup lang="ts">
import { ref } from 'vue'

// We tell the computer what a "Project" box looks like
interface Project {
  id: number
  name: string
  html_url: string
  stargazers_count: number
  // NEW: We also need to know about the owner of the project
  owner: {
    login: string
    avatar_url: string
    html_url: string
  }
}

// A sticky note to remember our switch: are we looking for a 'person' or a 'project'?
const searchMode = ref('person')

// We are creating a sticky note to hold the user's search word.
const searchName = ref('')

// Sticky notes for Person Search
const avatarUrl = ref('')
const profileUrl = ref('')
const topProjects = ref<Project[]>([])

// Sticky notes for Project Search
const repoSearchResults = ref<Project[]>([])

// A sticky note for any oopsies (errors)
const errorMessage = ref('')

// A sticky note to remember if the lights are ON or OFF!
const isDarkMode = ref(false)

// An instruction to flip the light switch!
const toggleTheme = () => {
  isDarkMode.value = !isDarkMode.value
}

// A secret sticky note for our Easter Egg!
const showEasterEgg = ref(false)

// A sticky note to count how many times we clicked search with an empty box!
const emptyClickCount = ref(0)

// A warning sign before going through the teleporter door!
// We added a special 'type' label so the computer knows WHICH door we are using.
const showAlert = (type: 'profile' | 'project') => {
  if (type === 'profile') {
    alert("Will visit user's profile")
  } else {
    alert('Will visit project')
  }
}

// Instruction for the postman when searching for a PERSON
const searchGitHubPerson = async () => {
  avatarUrl.value = ''
  profileUrl.value = ''
  topProjects.value = []
  errorMessage.value = ''

  try {
    const response = await fetch(`https://api.github.com/users/${searchName.value}`)
    if (!response.ok) {
      errorMessage.value = 'User not found'
      return
    }

    const data = await response.json()
    avatarUrl.value = data.avatar_url
    profileUrl.value = data.html_url

    const reposResponse = await fetch(`https://api.github.com/users/${searchName.value}/repos`)
    const reposData = await reposResponse.json()

    reposData.sort((a: Project, b: Project) => b.stargazers_count - a.stargazers_count)
    topProjects.value = reposData.slice(0, 3)
  } catch {
    errorMessage.value = 'Oh no, the internet is broken!'
  }
}

// Instruction for the postman when searching for a PROJECT
const searchGitHubProject = async () => {
  repoSearchResults.value = []
  errorMessage.value = ''

  try {
    const response = await fetch(
      `https://api.github.com/search/repositories?q=${searchName.value}&per_page=5&sort=stars`,
    )
    if (!response.ok) {
      errorMessage.value = 'Oops! We could not find any projects.'
      return
    }

    const data = await response.json()
    if (data.items.length === 0) {
      errorMessage.value = 'No projects found with that name.'
    } else {
      repoSearchResults.value = data.items
    }
  } catch {
    errorMessage.value = 'Oh no, the internet is broken!'
  }
}

// This is the big button instruction. It checks the switch first!
const handleSearch = () => {
  // If the box is empty, let's count the clicks!
  if (searchName.value.trim() === '') {
    emptyClickCount.value++
    // If they clicked an empty box 5 times... EASTER EGG!
    if (emptyClickCount.value >= 5) {
      showEasterEgg.value = true
      avatarUrl.value = ''
      repoSearchResults.value = []
      topProjects.value = []
      errorMessage.value = ''
      emptyClickCount.value = 0 // Reset the counter after we show it
    }
    return // Stop the postman here if it's empty
  }
  // If they actually typed something, reset the empty click counter!
  emptyClickCount.value = 0

  // Easter Egg check (by typing the secret words)!
  if (
    searchName.value.toLowerCase() === 'rickroll' ||
    searchName.value.toLowerCase() === 'easter egg'
  ) {
    showEasterEgg.value = true
    avatarUrl.value = ''
    repoSearchResults.value = []
    topProjects.value = []
    errorMessage.value = ''
    return
  }
  showEasterEgg.value = false

  if (searchMode.value === 'person') {
    searchGitHubPerson()
  } else {
    searchGitHubProject()
  }
}
</script>

<template>
  <!-- We use our magic string to add the 'dark-theme' label IF the lights are out! -->
  <div :class="['search-container', isDarkMode ? 'dark-theme' : '']">
    <!-- The light switch button! -->
    <button class="theme-btn" @click="toggleTheme">
      {{ isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode' }}
    </button>

    <h1>GitHub Scout</h1>

    <!-- APPEND 1: Unified Search Bar -->
    <!-- We put the switch, input box, and button all in one bar! -->
    <div class="unified-search-bar">
      <!-- The drop-down switch -->
      <select v-model="searchMode" class="search-select">
        <option value="person">👤 Person</option>
        <option value="project">📦 Project</option>
      </select>

      <!-- The placeholder text changes depending on our switch -->
      <!-- FIXED: "Type a username" -->
      <input
        type="text"
        v-model="searchName"
        :placeholder="searchMode === 'person' ? 'Type a username' : 'Type a project name...'"
        @keyup.enter="handleSearch"
      />

      <!-- When clicked, this button tells the postman to go! -->
      <button class="search-btn" @click="handleSearch">Search</button>
    </div>

    <!-- APPEND 2: The Easter Egg Video! -->
    <div class="easter-egg-box" v-if="showEasterEgg">
      <h2>🎉 You found the Easter Egg! 🎉</h2>
      <iframe
        width="100%"
        height="315"
        src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&si=5kplfTECBsrzLLNv&controls=0"
        title="YouTube video player"
        frameborder="0"
        allow="
          accelerometer;
          autoplay;
          clipboard-write;
          encrypted-media;
          gyroscope;
          picture-in-picture;
          web-share;
        "
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      >
      </iframe>
    </div>

    <!-- ======== PERSON SEARCH RESULTS ======== -->
    <div v-if="searchMode === 'person'">
      <div class="photo-box" v-if="avatarUrl !== ''">
        <!-- We pass the word 'profile' into our warning sign! -->
        <a :href="profileUrl" target="_blank" rel="noopener" @click="showAlert('profile')">
          <img :src="avatarUrl" alt="GitHub User Photo" />
        </a>
        <p class="click-hint">Click the photo to visit their page!</p>
      </div>

      <div class="projects-box" v-if="avatarUrl !== ''">
        <template v-if="topProjects.length > 0">
          <!-- FIXED: Top Projects -> Top 3 Projects -->
          <h3>Top 3 Projects 🌟</h3>
          <ul class="project-list">
            <li
              v-for="index in 3"
              :key="'slot-' + index"
              :class="['project-slot', topProjects[index - 1] ? 'is-filled' : 'is-empty']"
            >
              <template v-if="topProjects[index - 1]">
                <!-- We pass the word 'project' into our warning sign! -->
                <a
                  :href="topProjects[index - 1]!.html_url"
                  target="_blank"
                  rel="noopener"
                  @click="showAlert('project')"
                >
                  {{ topProjects[index - 1]!.name }}
                </a>
                <span class="stars">⭐ {{ topProjects[index - 1]!.stargazers_count }}</span>
              </template>
              <template v-else>
                <span class="empty-text">No project yet...</span>
              </template>
            </li>
          </ul>
        </template>
        <template v-else>
          <p class="no-projects-message">The user doesn't have project.</p>
        </template>
      </div>
    </div>

    <!-- ======== PROJECT SEARCH RESULTS ======== -->
    <div v-if="searchMode === 'project'">
      <div class="projects-box" v-if="repoSearchResults.length > 0">
        <h3>Found Projects 🚀</h3>
        <ul class="project-list">
          <li v-for="repo in repoSearchResults" :key="repo.id" class="repo-card">
            <!-- A tiny door to the creator's profile -->
            <!-- We pass the word 'profile' into our warning sign! -->
            <a
              :href="repo.owner.html_url"
              target="_blank"
              rel="noopener"
              class="creator-link"
              title="Visit Creator"
              @click="showAlert('profile')"
            >
              <img :src="repo.owner.avatar_url" alt="Creator Photo" class="tiny-avatar" />
            </a>

            <!-- A door to the project itself -->
            <div class="repo-info">
              <!-- We pass the word 'project' into our warning sign! -->
              <a
                :href="repo.html_url"
                target="_blank"
                rel="noopener"
                class="repo-name"
                @click="showAlert('project')"
              >
                {{ repo.name }}
              </a>
              <span class="stars">⭐ {{ repo.stargazers_count }}</span>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Show an error message if something went wrong -->
    <p v-if="errorMessage !== ''" class="error-message">
      {{ errorMessage }}
    </p>
  </div>
</template>

<style scoped>
/* Let's make it look like a nice, pretty card! */
.search-container {
  text-align: center;
  padding: 40px 20px;
  font-family: sans-serif;
  max-width: 450px;
  margin: 50px auto;
  background-color: white; /* Default light background */
  color: #333; /* Default light text */
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  position: relative; /* This helps us put the light switch in the corner */
  transition:
    background-color 0.3s,
    color 0.3s; /* Smooth color change! */
}

/* Our new Light Switch Button */
.theme-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: #555;
  font-weight: bold;
  padding: 5px 10px;
  border-radius: 20px;
  transition: background-color 0.2s;
}
.theme-btn:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

h1 {
  color: #333;
  margin-top: 0;
  margin-bottom: 25px;
  font-size: 28px;
}

/* --- APPEND: Unified Search Bar --- */
.unified-search-bar {
  display: flex;
  align-items: center;
  background-color: #fff;
  border: 2px solid #ddd;
  border-radius: 30px; /* Makes the entire bar look like a rounded pill! */
  padding: 4px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  margin-bottom: 20px;
}

/* When you click inside the bar, it glows blue! */
.unified-search-bar:focus-within {
  border-color: #007bff;
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.2);
}

.search-select {
  border: none;
  background: transparent;
  padding: 10px 5px 10px 15px;
  font-size: 15px;
  color: #555;
  outline: none;
  cursor: pointer;
  border-right: 1px solid #eee; /* A subtle line separating the switch and the input */
  font-weight: bold;
}

.unified-search-bar input {
  flex-grow: 1; /* Tells the input box to stretch and fill the remaining space */
  border: none;
  padding: 12px 15px;
  font-size: 16px;
  outline: none;
  background: transparent;
}

.search-btn {
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 25px; /* Round the button edges */
  padding: 10px 20px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;
}
.search-btn:hover {
  background-color: #0056b3;
}

/* Easter Egg Styles */
.easter-egg-box {
  margin-top: 30px;
  background: #fdfdfd;
  border: 2px dashed #ff6b6b;
  border-radius: 12px;
  padding: 20px;
}
.easter-egg-box h2 {
  color: #ff6b6b;
  margin-top: 0;
}
.easter-egg-box iframe {
  border-radius: 8px;
  border: 4px solid #eee; /* Light border by default */
}

.photo-box img {
  margin-top: 30px;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 4px solid #007bff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: transform 0.2s;
}
.photo-box img:hover {
  transform: scale(1.1);
}

.click-hint {
  font-size: 14px;
  color: #666;
  margin-top: 10px;
}

/* Paint for our Projects lists */
.projects-box {
  margin-top: 20px;
  text-align: left;
}

.projects-box h3 {
  text-align: center;
  color: #333;
}

.project-list {
  list-style: none;
  padding: 0;
}

.project-slot {
  margin-bottom: 10px;
  padding: 12px;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 24px;
}

.project-slot.is-filled {
  background-color: #f8f9fa;
  border-left: 4px solid #007bff;
}

.project-slot.is-empty {
  background-color: #e9ecef;
  border-left: 4px dashed #ccc;
}

/* New Repo Card Styles */
.repo-card {
  background-color: #fff;
  border: 1px solid #eee;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  margin-bottom: 15px;
  padding: 12px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 15px;
  border-left: 4px solid #28a745; /* Green stripe for projects */
  transition: transform 0.2s;
}
.repo-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.tiny-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid #ddd;
  cursor: pointer;
}
.tiny-avatar:hover {
  border-color: #28a745;
}

.repo-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-grow: 1;
}

.repo-name {
  font-size: 16px;
  color: #28a745;
  text-decoration: none;
  font-weight: bold;
  margin-bottom: 4px;
}
.repo-name:hover {
  text-decoration: underline;
}

.project-list a {
  color: #007bff;
  text-decoration: none;
  font-weight: bold;
}

.project-list a:hover {
  text-decoration: underline;
}

.stars {
  font-size: 14px;
  color: #555;
  font-weight: bold;
}

.empty-text {
  color: #999;
  font-style: italic;
}

.no-projects-message {
  text-align: center;
  color: #666;
  font-style: italic;
  margin-top: 20px;
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
}

.error-message {
  color: #dc3545;
  background-color: #f8d7da;
  padding: 10px;
  border-radius: 8px;
  margin-top: 20px;
  font-weight: bold;
}

/* ==================================================== */
/* 🌙 DARK MODE MAGIC PAINT! 🌙                         */
/* ==================================================== */
/* When the container gets the 'dark-theme' label, it applies these dark colors! */

.dark-theme {
  background-color: #2b2b2b; /* Classic Dark Gray! */
  color: #f8f9fa; /* Soft White text */
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

/* Make text inside headers and text boxes white */
.dark-theme h1,
.dark-theme h3 {
  color: #f8f9fa;
}

/* Paint the unified bar dark gray */
.dark-theme .unified-search-bar {
  background-color: #3b3b3b;
  border-color: #555;
}

/* Paint the mode switch dropdown light gray text on dark gray background */
.dark-theme .search-select {
  color: #ccc;
  border-right-color: #555;
}
.dark-theme .search-select option {
  background-color: #3b3b3b;
  color: #ccc;
}

/* The actual text box inside the bar */
.dark-theme .unified-search-bar input {
  color: white;
}
/* Change placeholder text color to gray so you can see it */
.dark-theme .unified-search-bar input::placeholder {
  color: #aaa;
}

/* Dark theme light switch button */
.dark-theme .theme-btn {
  color: #ccc;
}
.dark-theme .theme-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

/* Project boxes in the dark */
.dark-theme .project-slot.is-filled {
  background-color: #3b3b3b;
  color: white;
}
.dark-theme .project-slot.is-empty {
  background-color: #2b2b2b;
  border-left-color: #555;
}
.dark-theme .project-list a {
  color: #4ade80; /* A soft bright green! */
}
.dark-theme .stars {
  color: #bbb;
}
.dark-theme .empty-text {
  color: #888;
}

/* "No project yet" special message box in dark mode */
.dark-theme .no-projects-message {
  background-color: #3b3b3b;
  color: #bbb;
}

/* Found Project Cards */
.dark-theme .repo-card {
  background-color: #3b3b3b;
  border-color: #555;
  border-left-color: #4ade80; /* Match the soft green text */
}
.dark-theme .repo-name {
  color: #4ade80;
}

/* Easter Egg Dark Mode Paint */
.dark-theme .easter-egg-box {
  background-color: #222;
  border-color: #ff4757;
}
.dark-theme .easter-egg-box h2 {
  color: #ff4757;
}
.dark-theme .easter-egg-box iframe {
  border-color: #444; /* Darker border for the video in dark mode */
}

/* The hint text below photos */
.dark-theme .click-hint {
  color: #aaa;
}
</style>
