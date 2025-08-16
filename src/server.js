import express from "express";
import pkg from "pg";
import cors from "cors";

const { Pool } = pkg;
const app = express();
app.use(cors());
app.use(express.json());

// Conexão com PostgreSQL
const pool = new Pool({
  user: "postgres",     // seu usuário do pgAdmin
  host: "localhost",
  database: "barbearia", // nome do banco
  password: "sua_senha",
  port: 5432,           // padrão do Postgres
});

// Testar conexão
pool.connect()
  .then(() => console.log("Conectado ao PostgreSQL!"))
  .catch(err => console.error("Erro ao conectar:", err));

// Rota de cadastro de usuário
app.post("/usuarios", async (req, res) => {
  try {
    const { nome, email, senha, role } = req.body;
    const result = await pool.query(
      "INSERT INTO usuarios (nome, email, senha, role) VALUES ($1, $2, $3, $4) RETURNING *",
      [nome, email, senha, role]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rota de login
app.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;
    const result = await pool.query(
      "SELECT * FROM usuarios WHERE email = $1 AND senha = $2",
      [email, senha]
    );
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Credenciais inválidas" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rota de agendamento
app.post("/agendamentos", async (req, res) => {
  try {
    const { cliente_id, barbeiro_id, data, hora } = req.body;
    const result = await pool.query(
      "INSERT INTO agendamentos (cliente_id, barbeiro_id, data, hora) VALUES ($1, $2, $3, $4) RETURNING *",
      [cliente_id, barbeiro_id, data, hora]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});
