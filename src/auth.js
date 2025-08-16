// Login
async function login(email, senha) {
  const res = await fetch("http://localhost:3001/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha })
  });
  return await res.json();
}

// Cadastro
async function cadastrar(nome, email, senha, role) {
  const res = await fetch("http://localhost:3001/usuarios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha, role })
  });
  return await res.json();
}
