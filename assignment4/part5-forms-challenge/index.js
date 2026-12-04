/*
Name: Obinna Iweanoge
File: index.js
Date: 31 October 2026
Stops the demo feedback form from submitting.
*/

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});
