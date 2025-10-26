# 🎮 Gamehub – A Game Library  

> *An engaging online library for discovering and supporting indie game developers.*  
> Explore, learn, and connect through a curated collection of games — built with React and Firebase.  

---

## 🌐 Live Site  

🔗 [View Gamehub Live](https://gamehub-by-utsho.web.app/)

---

## 🧠 Project Purpose  

**Gamehub** is an interactive single-page web application where users can browse indie games, view detailed information, and support developers.  
It aims to create a vibrant platform for gamers and creators alike — combining a modern urban aesthetic with responsive design and user authentication.  

---

## 🧩 Key Features  

- 🏠 Homepage: Dynamic banner, top-rated games, and newsletter signup.

- 🎮 Game Details (Protected): Full game info; redirects unauthenticated users.

- 🔐 Auth System: Email/password + Google login, password rules, forgot password.

- 👤 My Profile: View & update name and photo.

- 🧭 Navigation: Shared layout, adaptive navbar, dynamic titles.

- ⚙️ Extras: Custom 404, additional themed page, smooth animations (feat. Framer Motion).

- 📱 Responsive: Seamlessly adapts to mobile, tablet, and desktop.

---

## 🧰 NPM Packages Used  

| Package | Purpose |
|---------|---------|
| **react** | Core frontend library for building UI components. |
| **react-dom** | Renders React components to the DOM. |
| **react-router** | Enables SPA routing and navigation. |
| **firebase** | Handles authentication, hosting. |
| **tailwindcss** | Utility-first CSS framework for rapid UI design. |
| **daisyui** | Tailwind component library for prebuilt UI elements. |
| **framer-motion** | Animation library for smooth transitions and effects. |
| **react-icons** | Provides a wide range of ready-to-use SVG icons. |
| **axios** | Promise-based HTTP client for making API requests. |
| **react-hook-form** | Simplifies form handling and validation in React. |

---

## 🚀 Get Started  

Follow these steps to run **Gamehub** locally and start exploring the project:  

### 1. **Clone the Repository**

```bash
git clone https://github.com/mahadyhassanutsho/gamehub.git
cd gamehub
```

### 2. **Install Dependencies**

Use your preferred package manager (npm or bun recommended):  

```bash
npm install
# or
bun install
```

### 3. **Set Up Environment Variables**

A sample environment file is already provided.  
Simply copy it to create your local environment configuration:  

```bash
cp .env.example .env.local
```

> 🧠 **Note:** The values in `.env.local` should match your Firebase project credentials.  
> You can find them in **Firebase Console → Project Settings → General → SDK Setup and Configuration**.  

### 4. **Run the Development Server**

Start the app in development mode:  

```bash
npm run dev
# or
bun dev
```

Once it’s running, open your browser and visit:  
👉 [http://localhost:5173](http://localhost:5173)

### 5. **Build for Production**

When you’re ready to deploy, build the optimized production version:  

```bash
npm run build
```

### 6. **Deploy (Optional)**

If deploying with Firebase Hosting:  

```bash
firebase deploy
```

---

🕹 **Now you’re all set!**  
Grab your controller (or keyboard), launch the dev server, and start exploring the world of indie games powered by **React + Firebase**.
