// Importar a conexão com o banco de dados
const db = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
function listarTodos() {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM clientes';
    db.all(sql, [], (erro, linhas) => {
      if (erro) reject(erro);
      else resolve(linhas);
    });
  });
}

// ============================================================
// FUNÇÃO: buscarPorId
function buscarPorId(id) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM clientes WHERE id = ?';
    db.get(sql, [id], (erro, linha) => {
      if (erro) reject(erro);
      else resolve(linha);
    });
  });
}

// ============================================================
// FUNÇÃO: criar
function criar(dados) {
  return new Promise((resolve, reject) => {
    const { nome, cpf, email, telefone, endereco } = dados;
    const sql = `
      INSERT INTO clientes (nome, cpf, email, telefone, endereco)
      VALUES (?, ?, ?, ?, ?)
    `;
    db.run(sql, [nome, cpf, email, telefone, endereco], function (erro) {
      if (erro) reject(erro);
      else resolve({ id: this.lastID, nome, cpf, email, telefone, endereco });
    });
  });
}

// ============================================================
// FUNÇÃO: atualizar
function atualizar(id, dados) {
  return new Promise((resolve, reject) => {
    const { nome, cpf, email, telefone, endereco } = dados;
    const sql = `
      UPDATE clientes
      SET nome = ?, cpf = ?, email = ?, telefone = ?, endereco = ?
      WHERE id = ?
    `;
    db.run(sql, [nome, cpf, email, telefone, endereco, id], function (erro) {
      if (erro) reject(erro);
      else if (this.changes === 0) resolve(null);
      else resolve({ id, nome, cpf, email, telefone, endereco });
    });
  });
}

// ============================================================
// FUNÇÃO: deletar
function deletar(id) {
  return new Promise((resolve, reject) => {
    const sql = 'DELETE FROM clientes WHERE id = ?';
    db.run(sql, [id], function (erro) {
      if (erro) reject(erro);
      else resolve(this.changes > 0);
    });
  });
}

// ============================================================
// FUNÇÃO: buscarPorEmail
function buscarPorEmail(email) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM clientes WHERE email = ?';
    db.get(sql, [email], (erro, linha) => {
      if (erro) reject(erro);
      else resolve(linha);
    });
  });
}

// ============================================================
// FUNÇÃO: buscarPorCpf
function buscarPorCpf(cpf) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM clientes WHERE cpf = ?';
    db.get(sql, [cpf], (erro, linha) => {
      if (erro) reject(erro);
      else resolve(linha);
    });
  });
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorEmail,
  buscarPorCpf
};

