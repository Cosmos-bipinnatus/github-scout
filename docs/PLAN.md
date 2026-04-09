# How We Built "GitHub Scout" (The Master Plan!)

Building this app was just like snapping together Lego blocks! Here is the story of how we built it, step by step, without any confusing computer words.

## 1. The Search Bar (Our Information Box)
First, we built an Information Box where you can type a username. We used an **Invisible magic connector string** to connect this box directly to a **Sticky note in memory**. As soon as you type, the sticky note automatically updates!

## 2. Finding the User (The Postman)
When you click the "Search" button, we **Send the postman to the giant GitHub library**. 
- The postman runs across the internet, finds the user's folder, and brings back a package of information (like their name and a link to their photo).
- We take that photo link and put it on a new **Sticky note in memory**.
- Then, our page wakes up and updates to show the photo!

## 3. Visiting Their Profile (The Teleporter)
We wanted to let you click the photo to visit the user's real GitHub page.
- We wrapped the photo inside a **Magic teleporter door**.
- We told the door exactly where to go using the link we saved on our sticky note.
- Now, clicking the photo opens a new tab! We even added a pop-up warning sign that pauses to tell you "Leaving the page!" before you go through the door.

## 4. The Top 3 Projects (The Copy Machine)
We didn't just want the user's photo; we wanted their best projects too!
- We sent the postman *back* to the GitHub library to get a list of all their projects.
- We sorted them by stars and kept only the top 3 on a **Sticky note in memory**.
- To draw them on the screen, we used the **Magic Copy Machine**. We told the machine: "Always draw exactly 3 project frames on the wall."

## 5. Empty Frames (The Light Switches)
What if a user has zero projects, or only one? We didn't want the design to look broken!
- Inside our Magic Copy Machine, we installed **Light switches**.
- If our sticky note has a project for that frame, we flip the switch ON to show a **Magic teleporter door** to the project.
- If there is no project for that frame, we flip the switch OFF and show a blank gray rectangle that says "No project yet..." instead. 
- If they have absolutely zero projects overall, we use a master Light switch to hide the frames completely and just show a message: "This user doesn't have any projects."

## 6. Dark Mode (The Magic Paint)
We added a button to turn the lights off!
- We created a **Sticky note in memory** called "isDarkMode" that starts out as false.
- When you click the moon/sun button, it flips the sticky note to true.
- When the sticky note is true, we splash "Dark Paint" over our Lego blocks, changing the background to dark gray and the text to white.

## 7. The Secret Easter Egg!
Just for fun, if you type "rickroll" or click the search button 5 times with an empty box, a hidden YouTube video appears! 
- We used another **Light switch** for this. It stays perfectly hidden until you trigger the secret, and then BAM—the switch flips, and the video starts playing!

---

# Original Technical Plan (For Reference)

# Application Flow: How the Search Works

1. **User Input:** The user types a username into the search input field (the "Information Box").
2. **Action Triggered:** The user clicks the "Search" button, which triggers a function in our app.
3. **API Request:** Our app sends a network request across the internet to the GitHub API, asking for data about that specific username.
4. **API Response:** GitHub processes the request and sends back a package of data (JSON) that contains the user's profile information, including the URL for their avatar (photo).
5. **UI Update:** Our app receives this data, saves it in our local memory (state), and updates the screen to display the photo using the avatar URL we just got.
## New Feature: Clickable Photo to GitHub Profile

1. **New Memory (State):** Create a new sticky note called `profileUrl` to hold the link to the user's GitHub page.
2. **Save the Data:** When the GitHub API (the postman) returns data, find the profile link (`data.html_url`) and save it to the `profileUrl` sticky note.
3. **Wrap in a Link:** In the HTML Skeleton (Template), wrap the existing `<img>` tag inside an anchor tag (`<a>`).
4. **Bind the Link:** Use the magic connector (`:href="profileUrl"`) to tell the anchor tag where to go.
5. **New Tab:** Add `target="_blank"` to the anchor tag so the profile opens in a new browser tab.

## New Feature: Top 3 Starred Repositories

1. **New Memory (State):** Create a new sticky note `topProjects` (an empty array `[]`) to hold the list of repositories.
2. **Second API Call:** Inside `searchGitHub`, after getting the user profile, make a second network request to fetch the user's repositories (`/users/{username}/repos`).
3. **Sort and Slice:** Sort the returned list of repositories based on `stargazers_count` from highest to lowest. Slice the list to keep only the top 3.
4. **Update Memory:** Save those top 3 repositories to the `topProjects` sticky note.
5. **The Magic Copy Machine (v-for):** In the template, use a `v-for` loop to automatically generate a clickable anchor tag (`<a>` with `target="_blank"`) for each repository in the list, displaying its name and star count.

## Bug Fix: Always Show 3 Project Boxes (Even if they have none!)

1. **Change the Machine Target:** Instead of telling the Magic Copy Machine (`v-for`) to look at the list of projects, we tell it to always loop exactly 3 times (`v-for="index in 3"`). This is like saying, "Always draw exactly 3 picture frames on the wall."
2. **Check for the Project:** Inside the loop, we check if our sticky note actually has a project for that specific frame (using `topProjects[index - 1]`).
3. **Show the Picture (v-if):** If there *is* a project, we build the teleporter door and show the stars.
4. **Show the Blank Frame (v-else):** If there *is not* a project, we build an empty gray rectangle that says "No project yet..." so the design doesn't break!

## Bug Fixes & Refinements: Empty State & Alert Box

1. **The 0 Projects Rule:** In the HTML Skeleton, we wrapped the "Top Projects" list inside a new light switch (`<template v-if="topProjects.length > 0">`). If the user has at least 1 project, we show the list (and pad it with gray boxes if needed). 
2. **The "No Projects" Message:** We used the exact opposite light switch (`<template v-else>`) to show a simple text message: "The user doesn't have project." whenever their list is completely empty.
3. **The Warning Sign (Alert):** We wrote a new tiny instruction called `showAlert` that makes a pop-up box appear on the screen.
4. **Triggering the Alert:** We tied this new instruction to our magic teleporter door (`<a>` tag) using `@click="showAlert"`. Now, whenever you click the photo, the computer pauses to show the pop-up before opening the new tab!

## New Feature: Theme Switcher (Dark Mode)

1. **New Memory (State):** Create a sticky note called `isDarkMode` starting as `false`.
2. **The Toggle Instruction:** Write a `toggleTheme` function that changes `isDarkMode` to its exact opposite.
3. **The Switch Button:** Add a button to the template that runs `toggleTheme` and changes its icon (☀️/🌙).
4. **The Magic Paint (Dynamic Class):** Tell the main `<div class="search-container">` to add the `dark-theme` label when `isDarkMode` is true.
5. **The Dark Paint (CSS):** Add CSS rules for `.dark-theme` to change the background to classic dark gray and text to white.

## Bug Fix: Dark Mode for Easter Egg

1. **The Issue:** The Easter Egg video box and its border still looked like the "Light Theme" even when Dark Mode was turned on.
2. **The Fix:** We added new `.dark-theme` CSS paint rules specifically for `.easter-egg-box` and the `iframe` inside it. Now, when the lights go out, the video box gets a sleek dark background (`#222`) and a dark border (`#444`).