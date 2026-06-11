import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCcgtGFArqUPgGwtiL0v5IZAsCwAxysZlM",
  authDomain: "soryadav-ai.firebaseapp.com",
  projectId: "soryadav-ai",
  storageBucket: "soryadav-ai.firebasestorage.app",
  messagingSenderId: "713727637301",
  appId: "1:713727637301:web:dacf511ad59e3cec787e7c",
  measurementId: "G-Z4S4LTGG2K"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();

const loginBtn = document.getElementById("googleLogin");

if(loginBtn){

loginBtn.addEventListener("click", async()=>{

try{

const result = await signInWithPopup(auth, provider);

const user = result.user;

localStorage.setItem("name", user.displayName);
localStorage.setItem("email", user.email);
localStorage.setItem("photo", user.photoURL);

window.location.href="dashboard.html";

}catch(error){

alert(error.message);

}

});

}

window.logout = async function(){

await signOut(auth);

localStorage.clear();

window.location.href="login.html";

}
