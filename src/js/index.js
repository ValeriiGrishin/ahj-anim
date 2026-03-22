import './style.css';
import Collapse from './Collapse';
import CallbackChat from './CallbackChat';
import Liker from './Liker';

// Collapse
const collapseBtn = document.querySelector('.collapse-btn');
const collapseContent = document.querySelector('.collapse-content');
if (collapseBtn && collapseContent) {
  new Collapse(collapseBtn, collapseContent);
}

// Callback Chat
const chatContainer = document.querySelector('.chat-container');
if (chatContainer) {
  new CallbackChat(chatContainer);
}

// Liker
const likeBtn = document.querySelector('.like-btn');
const heartsContainer = document.querySelector('.hearts-container');
if (likeBtn && heartsContainer) {
  new Liker(likeBtn, heartsContainer);
}