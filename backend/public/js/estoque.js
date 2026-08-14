// ======================================
// ESTOQUE
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarEstoque();
});

function iniciarEstoque() {
  configurarModal();
  configurarCadastro();
  carregarEstoque();
}

// ======================================
// MODAL
// ======================================

function configurarModal() {
  const modal = document.getElementById("meuModalEstoque");

  const abrir = document.getElementById("add-sale-button");

  const fechar = document.getElementById("fecharModal");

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

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.close();
      }
    });
  }
}

// ======================================
// CADASTRAR MOTO
// ======================================

function configurarCadastro() {
  const btn = document.getElementById("finalizar-cadastro");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const modelo = document.getElementById("modelo-estoque").value;

    const cor = document.getElementById("cor-estoque").value;

    const ano = document.getElementById("ano-estoque").value;

    const status = document.getElementById("status-select").value;

    const valor = document.getElementById("valor-venda").value;

    if (!modelo || !cor || !ano) {
      alert("Preencha todos os campos.");
      return;
    }

    const moto = await API.post("/api/estoque", {
      modelo,
      cor,
      ano,
      status,
      valor,
    });

    if (!moto) {
      alert("Erro ao cadastrar moto.");
      return;
    }

    atualizarFicha(moto);

    limparFormulario();

    document.getElementById("meuModalEstoque").close();

    alert("Moto cadastrada!");
  });
}

// ======================================
// LISTAR ESTOQUE
// ======================================

async function carregarEstoque() {
  const motos = await API.get("/api/estoque");

  if (!motos) return;

  const ultimaMoto = motos[motos.length - 1];

  if (!ultimaMoto) return;

  atualizarFicha(ultimaMoto);
}

// ======================================
// ATUALIZAR TELA
// ======================================

function atualizarFicha(moto) {
  const modelo = document.querySelector("#modelo-Estoque p");

  const cor = document.querySelector("#cor-modelo-Estoque p");

  const ano = document.querySelector("#ano-Modelo-Estoque p");

  const status = document.querySelector("#status-Modelo-Estoque p");

  if (modelo) modelo.textContent = moto.modelo;

  if (cor) cor.textContent = moto.cor;

  if (ano) ano.textContent = moto.ano;

  if (status) status.textContent = moto.status || "Disponível";
}

// ======================================
// LIMPAR FORMULÁRIO
// ======================================

function limparFormulario() {
  document.getElementById("modelo-estoque").value = "";

  document.getElementById("cor-estoque").value = "";

  document.getElementById("ano-estoque").value = "";

  document.getElementById("status-select").value = "";

  document.getElementById("valor-venda").value = "";
}
