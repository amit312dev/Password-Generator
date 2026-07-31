# 🔐 React Password Generator

A sleek, highly optimized dynamic password generator application built with **React**, **Vite**, and **Tailwind CSS**. This project demonstrates an advanced implementation of React Hooks to handle complex state management and web API interactions smoothly.

🚀 **Live Demo:** Link will be provided after deployment

---

## ✨ Features

- **Dynamic Length Control:** Adjust password length dynamically from 6 to 20 characters via a slider.
- **Custom Variations:** Toggle configurations to instantly include/exclude Numbers (`0-9`) and Special Characters (`~!@#$%^&*...`).
- **One-Click Copy:** Copies the generated password to your clipboard seamlessly using native Web APIs.
- **Smart UI Feedback:** Button color turns green and changes to **"Copied!"** for 2 seconds to improve UX.
- **Fully Responsive:** Styled using Tailwind CSS mobile-first utility classes.

---

## 🛠️ Deep Dive into React Hooks Used

This project was intentionally built to showcase clean architecture and optimization using four essential React Hooks:

1. **`useState`**: Manages mutable reactive states such as the password string, character preferences, slider length, and copy status.
2. **`useCallback`**: Optimizes performance by memoizing the `passwordGenerator` and `copyPasswordToClipboard` functions. It prevents unnecessary function re-creation during component re-renders.
3. **`useEffect`**: Automated lifecycle management. It monitors adjustments in length or character checkboxes and automatically regenerates a secure password on-the-fly.
4. **`useRef`**: Binds directly to the HTML `<input>` DOM node. This provides clean accessibility to run native methods like `.select()` for text highlighting during the copy event, without breaking component state.

---

## 🚀 Getting Started

Follow these steps to run the project locally:

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd react-password-generator
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

---

## 🎨 Tech Stack

- **Frontend Framework:** React (Vite template)
- **Styling:** Tailwind CSS

---

## 📝 Key Takeaways & Bug Fixes during Development
- Fixed a boundary index bug in string character fetching by removing unsafe index offsets, ensuring password generations never return `undefined`.
- Solved DOM leakage issues with `useRef` where rewriting references with raw state variables threw runtime exceptions during `.select()` operations.
- Fine-tuned conditional Tailwind styling to dynamically transition background state classes during specific runtime triggers (`isCopied`).
