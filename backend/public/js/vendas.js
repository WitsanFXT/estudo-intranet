// ======================================
// VENDAS
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarVendas();
});

function iniciarVendas() {
  configurarModal();
  carregarClientes();
  configurarVenda();
  carregarUltimaVenda();
}

// ======================================
// MODAL
// ======================================

function configurarModal() {
  const modal = document.getElementById("meuModalVendas");

  const abrir = document.getElementById("add-sale-button");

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
// CARREGAR CLIENTES
// ======================================

async function carregarClientes() {
  const select = document.getElementById("cliente-select");

  if (!select) return;

  const clientes = await API.get("/api/clientes");

  if (!clientes) return;

  select.innerHTML = '<option value="">Selecione o Cliente</option>';

  clientes.forEach((cliente) => {
    const option = document.createElement("option");

    option.value = cliente.nome;
    option.textContent = cliente.nome;

    select.appendChild(option);
  });
}

// ======================================
// CADASTRAR VENDA
// ======================================

function configurarVenda() {
  const btn = document.getElementById("finalizar-venda");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const cliente = document.getElementById("cliente-select").value;

    const moto = document.getElementById("moto-select").value;

    const tipo = document.getElementById("tipo-venda").value;

    const valor = document.getElementById("valor-venda").value;

    if (!cliente || !moto || !tipo || !valor) {
      alert("Preencha todos os campos.");

      return;
    }

    const venda = await API.post("/api/vendas", {
      cliente,
      moto,
      tipo,
      valor,
    });

    if (!venda) {
      alert("Erro ao registrar venda.");

      return;
    }

    atualizarFicha(venda);

    limparFormulario();

    document.getElementById("meuModalVendas").close();

    alert("Venda registrada com sucesso!");
  });
}

// ======================================
// CARREGAR ÚLTIMA VENDA
// ======================================

async function carregarUltimaVenda() {
  const vendas = await API.get("/api/vendas");

  if (!vendas) return;

  const ultimaVenda = vendas[vendas.length - 1];

  if (!ultimaVenda) return;

  atualizarFicha(ultimaVenda);
}

// ======================================
// EXIBIR VENDA
// ======================================

function atualizarFicha(venda) {
  const cliente = document.getElementById("name-client");

  const moto = document.getElementById("moto-Client");

  const valor = document.getElementById("value-Client");

  const data = document.getElementById("date-Client");

  if (cliente) cliente.textContent = venda.cliente;

  if (moto) moto.textContent = venda.moto;

  if (valor) valor.textContent = formatarMoeda(venda.valor);

  if (data)
    data.textContent = venda.data || new Date().toLocaleDateString("pt-BR");
}

// ======================================
// LIMPAR FORMULÁRIO
// ======================================

function limparFormulario() {
  document.getElementById("cliente-select").value = "";

  document.getElementById("moto-select").value = "";

  document.getElementById("tipo-venda").value = "";

  document.getElementById("valor-venda").value = "";
}

// ======================================
// UTILITÁRIOS
// ======================================

function formatarMoeda(valor) {
  const numero = Number(valor);

  if (isNaN(numero)) return valor;

  return numero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
