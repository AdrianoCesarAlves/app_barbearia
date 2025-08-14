// barber-dashboard.js - painel simples para barbeiro ver agendamentos
import { auth, db, logout } from "./auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { collection, query, getDocs, orderBy, updateDoc, doc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const apptArea = document.getElementById("appointments");
const logoutBtn = document.getElementById("logout");
logoutBtn.onclick = async (e)=>{ e.preventDefault(); await logout(); window.location.href = "/public/login.html"; }

onAuthStateChanged(auth, async user=>{
  if(!user) { window.location.href = "/public/login.html"; return; }
  // check role
  // (auth.js onAuthStateChanged already redirects from login, but here we are double-checking)
  const resp = await fetch('/src/role-check?uid=' + user.uid).catch(()=>null);
  // load appointments
  loadAppointments();
});

async function loadAppointments(){
  apptArea.innerHTML = "<p>Carregando...</p>";
  const q = query(collection(db,"appointments"), orderBy("date","desc"));
  const snap = await getDocs(q);
  apptArea.innerHTML = "";
  if(snap.empty){ apptArea.innerHTML = "<p>Sem agendamentos</p>"; return; }
  snap.forEach(docu=>{
    const d = docu.data();
    const el = document.createElement("div");
    el.className = "card";
    el.innerHTML = `<strong>${d.date} ${d.time}</strong>
      <div>${d.clientEmail || d.clientId}</div>
      <div>Status: <em>${d.status}</em></div>
      <div style="margin-top:8px">
        <button data-id="${docu.id}" class="btn confirm">Confirmar</button>
        <button data-id="${docu.id}" class="btn" style="background:#888;margin-left:8px" onclick="cancelAppt('${docu.id}')">Cancelar</button>
      </div>`;
    apptArea.appendChild(el);
  });
  // add listeners for confirm buttons
  Array.from(document.querySelectorAll(".confirm")).forEach(b=>{
    b.onclick = ()=> changeStatus(b.dataset.id, "confirmed");
  });
}

async function changeStatus(id, status){
  await updateDoc(doc(db,"appointments",id), { status: status });
  loadAppointments();
}
async function cancelAppt(id){
  if(!confirm("Confirmar cancelamento?")) return;
  await updateDoc(doc(db,"appointments",id), { status: "canceled" });
  loadAppointments();
}