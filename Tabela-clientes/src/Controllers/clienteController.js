// Importar as funções do Model
const ClienteModel = require('../Models/clienteModel');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /clientes
// ============================================================
async function listarTodos(req, res) {
  try {
    const clientes = await ClienteModel.listarTodos();
    res.status(200).json(clientes);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar clientes',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId
// ROTA: GET /clientes/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }

    const cliente = await ClienteModel.buscarPorId(id);
    if (cliente) {
      res.status(200).json(cliente);
    } else {
      res.status(404).json({ mensagem: `Cliente ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar cliente',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: criar
// ROTA: POST /clientes
// ============================================================
async function criar(req, res) {
  try {
    const { nome, cpf, email, telefone, endereco } = req.body;

    // Validações
    if (!nome || !cpf || !email) {
      return res.status(400).json({
        mensagem: 'Nome, CPF e Email são obrigatórios'
      });
    }

    if (cpf.length !== 11) {
      return res.status(400).json({
        mensagem: 'CPF deve conter 11 dígitos'
      });
    }

    const novoCliente = await ClienteModel.criar({
      nome,
      cpf,
      email,
      telefone,
      endereco
    });

    res.status(201).json(novoCliente);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar cliente',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar
// ROTA: PUT /clientes/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nome, cpf, email, telefone, endereco } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }

    if (!nome || !cpf || !email) {
      return res.status(400).json({
        mensagem: 'Nome, CPF e Email são obrigatórios'
      });
    }

    const clienteAtualizado = await ClienteModel.atualizar(id, {
      nome,
      cpf,
      email,
      telefone,
      endereco
    });

    if (clienteAtualizado) {
      res.status(200).json(clienteAtualizado);
    } else {
      res.status(404).json({ mensagem: `Cliente ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar cliente',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: deletar
// ROTA: DELETE /clientes/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }

    const deletado = await ClienteModel.deletar(id);
    if (deletado) {
      res.status(200).json({ mensagem: `Cliente ${id} removido com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Cliente ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar cliente',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorCpf
// ROTA: GET /clientes/cpf/:cpf
// ============================================================
async function buscarPorCpf(req, res) {
  try {
    const { cpf } = req.params;
    const cliente = await ClienteModel.buscarPorCpf(cpf);

    if (cliente) {
      res.status(200).json(cliente);
    } else {
      res.status(404).json({ mensagem: `Cliente com CPF ${cpf} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar cliente por CPF',
      erro: erro.message
    });
  }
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
  buscarPorCpf
};
