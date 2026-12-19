/*
Name: Obinna Iweanoge
File: main.js
Date: 18 December 2026
Description: Comment controls for the MDN wildlife accessibility exercise.
*/
// functionality for showing/hiding the comments section

const showHideBtn = document.querySelector('.show-hide');
const commentWrapper = document.querySelector('.comment-wrapper');

// The content remains visible when JavaScript is unavailable.
commentWrapper.hidden = true;
showHideBtn.hidden = false;
showHideBtn.textContent = 'Show comments';
showHideBtn.setAttribute('aria-expanded', 'false');

showHideBtn.addEventListener('click', function () {
  const willOpen = commentWrapper.hidden;
  commentWrapper.hidden = !willOpen;
  showHideBtn.textContent = willOpen ? 'Hide comments' : 'Show comments';
  showHideBtn.setAttribute('aria-expanded', String(willOpen));
});

// functionality for adding a new comment via the comments form

const form = document.querySelector('.comment-form');
const nameField = document.querySelector('#name');
const commentField = document.querySelector('#comment');
const list = document.querySelector('.comment-container');
const status = document.querySelector('.comment-status');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  submitComment();
});

function submitComment() {
  const listItem = document.createElement('li');
  const namePara = document.createElement('p');
  const commentPara = document.createElement('p');
  const nameValue = nameField.value.trim();
  const commentValue = commentField.value.trim();

  if (!nameValue || !commentValue) {
    status.textContent = "Please enter a name and a comment.";
    (nameValue ? commentField : nameField).focus();
    return;
  }

  namePara.textContent = nameValue;
  commentPara.textContent = commentValue;

  list.appendChild(listItem);
  listItem.appendChild(namePara);
  listItem.appendChild(commentPara);

  nameField.value = '';
  commentField.value = '';
  status.textContent = 'Comment added.';
  nameField.focus();
}
