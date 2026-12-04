/*
Name: Obinna Iweanoge
File: index.js
Date: 31 October 2026
Stops the demo feedback form from submitting.
*/

// Stop the demo form from submitting and reloading the page
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});
