# 📝 To-Do List Web App

A simple, clean To-Do List application built using **HTML, CSS, and JavaScript** — no frameworks or libraries. Created as a mini project to practice DOM manipulation, event handling, and state management in vanilla JavaScript.

## 🔗 Live Demo

> Add your GitHub Pages link here after deployment (see "Deploy on GitHub Pages" below)

## ✨ Features

- ➕ Add new tasks (via button click or pressing `Enter`)
- ✅ Mark tasks as complete/incomplete
- 🗑️ Delete individual tasks
- 🔍 Filter tasks by **All / Active / Completed**
- 🔢 Live counter showing number of remaining tasks
- 🧹 Clear all completed tasks in one click
- 🎨 Clean, responsive gradient UI with smooth animations
- 🔒 Basic input sanitization to prevent broken/unsafe HTML rendering

## 🛠️ Built With

- **HTML5** – page structure
- **CSS3** – styling, Flexbox layout, transitions, and keyframe animations
- **JavaScript (Vanilla ES6)** – app logic: state management, DOM rendering, event handling

## 📂 Project Structure

```
todo-list-project/
│
├── todo-list.html   # Complete app (HTML + CSS + JS in one file)
└── README.md        # Project documentation
```

## 🚀 Getting Started

### Run locally

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/todo-list-project.git
   ```
2. Open `todo-list.html` in any web browser — that's it, no build step or dependencies needed.

### Deploy on GitHub Pages

1. Go to your repo on GitHub → **Settings** → **Pages**
2. Under "Branch", select `main` and folder `/root`, then **Save**
3. GitHub will give you a live URL like `https://your-username.github.io/todo-list-project/todo-list.html`

## 🧠 How It Works

- All tasks are stored in a JavaScript array (`tasks`), where each task is an object:
  ```js
  { id: Date.now(), text: "Buy groceries", completed: false }
  ```
- Every user action (add, toggle, delete, filter, clear) updates this array and then calls `renderTasks()`, which rebuilds the visible list from scratch — keeping the UI always in sync with the data.
- Note: tasks currently reset on page refresh since they're stored in memory only (no `localStorage` used). This keeps the demo simple and dependency-free.

## 🔮 Possible Improvements

- [ ] Persist tasks using `localStorage`
- [ ] Add due dates and priority levels
- [ ] Add drag-and-drop task reordering
- [ ] Add edit-task functionality
- [ ] Add dark mode toggle

## 📄 License

This project is open source and free to use for learning purposes.

---

Made as a mini project to practice front-end fundamentals.
