// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut 
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAniKTyr2DYSpXyUHruRT0PKpFee-ZIUYI",
    authDomain: "lab-auth-firebase-61753.firebaseapp.com",
    projectId: "lab-auth-firebase-61753",
    storageBucket: "lab-auth-firebase-61753.firebasestorage.app",
    messagingSenderId: "1027771147505",
    appId: "1:1027771147505:web:c4173f391617c96c117550"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Test
console.log("Firebase conectado correctamente");
console.log(app);

// Formulario de Registro
const formRegistro = document.getElementById("form-registro");
if (formRegistro) {
    formRegistro.addEventListener("submit", async (event) => {
        event.preventDefault();
        
        const email = document.getElementById("email-registro").value;
        const password = document.getElementById("password-registro").value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            console.log("Usuario creado:", userCredential.user);
            alert("Usuario registrado correctamente");
            window.location.href = "index.html";
        } catch (error) {
            console.error("Error al registrar usuario:", error.message);
            alert("Error al registrar usuario: " + error.message);
        }
    });
}

// Formulario de Inicio de Sesión
const formLogin = document.getElementById("form-login");
if (formLogin) {
    formLogin.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email-login").value;
        const password = document.getElementById("password-login").value;

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log("Usuario autenticado:", userCredential.user);
            alert("Inicio de sesión exitoso");
            window.location.href = "dashboard.html";
        } catch (error) {
            console.error(error);
            alert("Correo electrónico o contraseña incorrectos");
        }
    });
}

// Private (Dashboard - Validar sesión del usuario)
const usuarioInfo = document.getElementById("usuario-info");
if (usuarioInfo) {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            usuarioInfo.textContent = "Bienvenido: " + user.email;
        } else {
            window.location.href = "index.html";
        }
    });
}

// Logout (Cierre de sesión)
const btnLogout = document.getElementById("btn-logout");
if (btnLogout) {
    btnLogout.addEventListener("click", async () => {
        try {
            await signOut(auth);
            alert("Sesión cerrada correctamente");
            window.location.href = "index.html";
        } catch (error) {
            console.error(error);
            alert("Error al cerrar sesión");
        }
    });
}