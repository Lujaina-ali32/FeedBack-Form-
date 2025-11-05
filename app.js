import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQsdKOlG6fcFAw1UxXA4qBSL3_OrjUCEI",
  authDomain: "real-time-database-4c3c2.firebaseapp.com",
  databaseURL: "https://real-time-database-4c3c2-default-rtdb.firebaseio.com",
  projectId: "real-time-database-4c3c2",
  storageBucket: "real-time-database-4c3c2.firebasestorage.app",
  messagingSenderId: "811874664813",
  appId: "1:811874664813:web:980fbea1f2a24591845a64",
  measurementId: "G-F2FKP0ZEEF"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);
const db = getDatabase(app);

const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const rating = document.getElementById("rating").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !rating || !message) {
    alert("Please fill all fields ✨");
    return;
  }

  push(ref(db, "feedback"), {
    name,
    email,
    rating,
    message,
    timestamp: new Date().toISOString()
  })
    .then(() => {
      alert("💖 Thanks for your Feedback! ♥️");
      feedbackForm.reset();
    })
    .catch((error) => {
      alert("Error submitting feedback: " + error.message);
    });
});


document.querySelectorAll(".input").forEach((input) => {
  input.addEventListener("input", () => {
    input.setAttribute("data-filled", input.value.length > 0);
  });
});