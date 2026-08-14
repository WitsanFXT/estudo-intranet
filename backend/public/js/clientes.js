// ======================================
// CLIENTES
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarClientes();
});

function iniciarClientes() {
  configurarModal();
  configurarCadastro();
  configurarPesquisa();
  carregarClientes();
}

// ======================================
// MODAL
// ======================================

function configurarModal() {
  const modal = document.getElementById("meuModal");

  const abrir = document.getElementById("add-client-button");

  const fechar = document.getElementById("fecharModal");

  const cancelar = document.getElementById("cancelarCliente");

  if (abrir && modal) {
    abrir.addEventListener("click", () => {
      modal.showModal();
    });
  }

  if (fechar && modal) {
    fechar.addEventListener("click", () => {
      modal.close();
    });
  }

  if (cancelar && modal) {
    cancelar.addEventListener("click", () => {
      modal.close();
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.close();
      }
    });
  }
}

// ======================================
// CADASTRO
// ======================================

function configurarCadastro() {
  const salvar = document.getElementById("salvarCliente");

  if (!salvar) return;

  salvar.addEventListener("click", async () => {
    const nome = document.getElementById("nome").value;

    const cpf = document.getElementById("cpf").value;

    const telefone = document.getElementById("telefone").value;

    const endereco = document.getElementById("endereco").value;

    if (!nome || !cpf || !telefone) {
      alert("Preencha Nome, CPF e Telefone.");
      return;
    }

    const cliente = await API.post("/api/clientes", {
      nome,
      cpf,
      telefone,
      endereco,
    });

    if (!cliente) {
      alert("Erro ao cadastrar cliente.");
      return;
    }

    limparFormulario();

    document.getElementById("meuModal").close();

    carregarClientes();

    alert("Cliente cadastrado!");
  });
}

// ======================================
// LISTAGEM
// ======================================

async function carregarClientes() {
  const clientes = await API.get("/api/clientes");

  if (!clientes) return;

  const ultimo = clientes[clientes.length - 1];

  if (!ultimo) return;

  atualizarFicha(ultimo);
}

// ======================================
// EXIBIÇÃO
// ======================================

function atualizarFicha(cliente) {
  const nome = document.getElementById("name-client");

  const cpf = document.getElementById("cpf-client");

  const telefone = document.getElementById("phone-client");

  if (nome) nome.textContent = cliente.nome;

  if (cpf) cpf.textContent = cliente.cpf;

  if (telefone) telefone.textContent = cliente.telefone;
}

// ======================================
// PESQUISA
// ======================================

function configurarPesquisa() {
  const btn = document.getElementById("search-button");

  const input = document.getElementById("search-input");

  if (!btn || !input) return;

  btn.addEventListener("click", pesquisarCliente);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      pesquisarCliente();
    }
  });
}

async function pesquisarCliente() {
  const termo = document.getElementById("search-input").value.toLowerCase();

  const clientes = await API.get("/api/clientes");

  if (!clientes) return;

  const cliente = clientes.find((c) => c.nome.toLowerCase().includes(termo));

  if (!cliente) {
    alert("Cliente não encontrado.");

    return;
  }

  atualizarFicha(cliente);
}

// ======================================
// UTILITÁRIOS
// ======================================

function limparFormulario() {
  document.getElementById("nome").value = "";

  document.getElementById("cpf").value = "";

  document.getElementById("telefone").value = "";

  document.getElementById("endereco").value = "";
}
