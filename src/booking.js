// booking.js - lógica básica de agendamento (cliente)
import { auth, db, logout, getCurrentUserRole } from "./auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { collection, addDoc, query, where, getDocs, orderBy } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const welcome = document.getElementById("welcome");
const authActions = document.getElementById("auth-actions");
const bookingControls = document.getElementById("booking-controls");
const dateInput = document.getElementById("date");
const timesDiv = document.getElementById("times");
const bookBtn = document.getElementById("book");
const myAppointments = document.getElementById("my-appointments");
let selectedTime = null;

function renderTimes(){
  timesDiv.innerHTML = "";
  // Simple example times
  const slots = ["09:00","10:00","11:00","13:00","14:00","15:00","16:00"];
  slots.forEach(s=>{
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = s;
    btn.onclick = ()=> {
      Array.from(timesDiv.children).forEach(c=>c.classList.remove("active"));
      btn.classList.add("active");
      selectedTime = s;
    };
    timesDiv.appendChild(btn);
  });
}
renderTimes();

onAuthStateChanged(auth, async user=>{
  if(user){
    const role = await getCurrentUserRole(user.uid);
    welcome.textContent = "Olá, " + (user.email || "cliente");
    authActions.innerHTML = '<button id="go-logout" class="btn">Sair</button>';
    document.getElementById("go-logout").onclick = async ()=>{ await logout(); location.reload() };
    if(role === "cliente"){
      bookingControls.style.display = "block";
      loadMyAppointments(user.uid);
    } else {
      // if barber logged in, go to barber dashboard
      window.location.href = "/public/barber.html";
    }
  } else {
    welcome.textContent = "Você não está logado.";
    authActions.innerHTML = '<a class="btn" href="login.html">Entrar / Cadastrar</a>';
    bookingControls.style.display = "none";
  }
});

bookBtn.onclick = async ()=>{
  const user = auth.currentUser;
  if(!user){ alert("Faça login para agendar"); return; }
  if(!dateInput.value || !selectedTime){ alert("Escolha data e horário"); return; }
  const appt = {
    clientId: user.uid,
    clientEmail: user.email || null,
    date: dateInput.value,
    time: selectedTime,
    status: "pending",
    createdAt: new Date()
  };
  await addDoc(collection(db, "appointments"), appt);
  alert("Agendamento solicitado!");
  loadMyAppointments(user.uid);
};

async function loadMyAppointments(uid){
  myAppointments.innerHTML = "<h4>Meus agendamentos</h4>";
  const q = query(collection(db,"appointments"), where("clientId","==",uid), orderBy("createdAt","desc"));
  const snap = await getDocs(q);
  if(snap.empty){ myAppointments.innerHTML += "<p>Nenhum agendamento</p>"; return; }
  snap.forEach(doc=>{
    const d = doc.data();
    const el = document.createElement("div");
    el.className = "card";
    el.innerHTML = `<strong>${d.date} ${d.time}</strong><div>${d.status}</div>`;
    myAppointments.appendChild(el);
  });
}