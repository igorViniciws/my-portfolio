import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA9M5S7gDC1rhaPRPa1lhWjkl-ks2oiehg",
  authDomain: "igor-portfolio-21956.firebaseapp.com",
  projectId: "igor-portfolio-21956",
  storageBucket: "igor-portfolio-21956.firebasestorage.app",
  messagingSenderId: "193037932746",
  appId: "1:193037932746:web:9c02bdb78d52c1bfc0bc33"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = form.name.value;
  const email = form.email.value;
  const message = form.querySelector("textarea").value;

  await addDoc(collection(db, "messages"), {
    name,
    email,
    message,
    createdAt: serverTimestamp()
  });

  alert("Mensagem enviada!");
  form.reset();
});
