# 🍔 Hushy's Diner – Simple Ordering App

A small mobile restaurant menu that lets users add dishes to an order, remove them, see the total price and pay with a card details form.

Solo project from the [Scrimba Fullstack Developer Path](https://scrimba.com/fullstack-path-c0fullstack) (*JavaScript Fundamentals* module), built from a Figma design provided by Scrimba.

**🌐 Live demo:** [Hushy's Diner]([Live](https://scrimorderingapp.netlify.app))

![Screenshot of Hushy's Diner](./images/screenshot.png)

## ✨ Features

- Display a menu of dishes generated from JavaScript data
- Add dishes to the order, including the same dish several times
- Remove a specific dish from the order
- Calculate and update the total price automatically
- Hide the order section when it is empty
- Open a payment modal with a card details form
- Block menu and order actions while the payment modal is open
- Show a personalized thank-you message after payment
- Start a new order after paying

## 🛠️ Built with

- HTML5
- CSS3 (Flexbox, fixed positioning)
- Vanilla JavaScript (ES Modules)
- Google Fonts: Smythe, Roboto

## 🧠 What I practiced

- Importing and exporting JavaScript data with ES Modules
- Rendering lists with `map()`, `join()` and template literals
- Handling clicks with event delegation and `data-*` attributes
- Finding an item in an array with `find()`
- Removing an item at a given index with `splice()`
- Calculating a total with `reduce()`
- Handling a form with the `submit` event, `preventDefault()` and `FormData`
- Validating form fields with the `required` attribute
- Showing and hiding content with CSS classes
- Centering a modal with `position: fixed` and `transform`
- Building a mobile-first layout from a Figma design

## 🚀 Run it locally

```bash
git clone https://github.com/Hushhhy/simpleOrderingApp.git
cd simpleOrderingApp
```

Open the project with a local server, such as the VS Code **Live Server** extension, so that JavaScript modules load correctly.

## 📁 Project structure

```text
simpleOrderingApp/
├── index.html
├── index.css
├── index.js
├── data.js
└── images/
    ├── screenshot.png
    ├── banner.png
    └── menu images
```

## 🙏 Credits

- Project brief and design: [Scrimba](https://scrimba.com)
- Built by [Alexis Carpentier](https://github.com/Hushhhy)
