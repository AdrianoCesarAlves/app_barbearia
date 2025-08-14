# Barbearia - Projeto reestruturado

Estrutura criada para integrar com Firebase (Authentication + Firestore) e separar áreas
de Cliente e Barbeiro.

## Estrutura do projeto
/public
  - index.html           # Landing / cliente (mobile-first)
  - barber.html          # Área do barbeiro (dashboard)
  - login.html           # Página de login / cadastro
  - styles.css
/src
  - auth.js              # Inicializa Firebase e funções de autenticação
  - booking.js           # Lógica de agendamento (cliente)
  - barber-dashboard.js  # Lógica do painel do barbeiro
firebase-config.js       # COLE AQUI SUA CONFIG DO FIREBASE (veja abaixo)
firestore.rules          # Regras iniciais do Firestore
package.json             # Dependências (opcional)

## Como usar
1. Vá ao console do Firebase e crie um projeto.
2. Ative Authentication (Email/Password) e Firestore.
3. Copie sua config do Firebase e cole em `firebase-config.js` no formato exportado.
4. Abra `public/login.html` e crie contas (escolha role: 'cliente' ou 'barbeiro').
5. Rode localmente com um servidor estático (ex: `npx serve public`) ou use Firebase Hosting.

## Regras Firestore sugeridas
As regras básicas já estão em `firestore.rules`. Ajuste conforme necessidade.