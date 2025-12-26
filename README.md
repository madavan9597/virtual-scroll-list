# 🚀 Virtual Scroll List (10,000+ Items)

A high-performance virtualized scroll list built with JavaScript that efficiently renders large datasets by only displaying visible items in the viewport.

This project demonstrates how modern frontend applications handle large lists smoothly using windowing (virtualization) techniques.

## ✨ Features

- Efficiently renders 10,000+ list items
- Uses list virtualization (windowing) to minimize DOM nodes
- Maps scroll position to data indices for dynamic rendering
- Uses `requestAnimationFrame` for smooth scroll updates
- Handles window resize and edge cases
- Clean and modular architecture
- No external libraries — pure HTML, CSS, and JavaScript

---

## 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser APIs (`scroll`, `requestAnimationFrame`, DOM)

---

## 🧠 How It Works

Instead of rendering all 10,000 items in the DOM, this project:

1. Calculates which items are visible based on the scroll position.
2. Renders only those items plus a small buffer above and below.
3. Positions each visible item correctly using `translateY`.
4. Fakes the total list height so the scrollbar behaves naturally.
5. Updates the rendered items efficiently during scrolling.

This drastically improves performance and prevents UI lag.

---


