// ======================================
// RH - RECURSOS HUMANOS
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarRH();
});

function iniciarRH() {
  configurarModal();
  configurarCadastro();
  carregarFuncionarios();
}

// ======================================
// MODAL
// ======================================

function configurarModal() {
  const modal = document.getElementById("meuModalRH");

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
// CADASTRO
// ======================================

function configurarCadastro() {
  const btn = document.getElementById("finalizar-cadastro");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const nome = document.getElementById("funcionario-cad").value;

    const funcao = document.getElementById("funcao-cad").value;

    const admissao = document.getElementById("data-cad").value;

    if (!nome || !funcao || !admissao) {
      alert("Preencha todos os campos.");
      return;
    }

    const funcionario = await API.post("/api/rh", {
      nome,
      funcao,
      admissao,
    });

    if (!funcionario) {
      alert("Erro ao cadastrar funcionário.");
      return;
    }

    atualizarFicha(funcionario);

    limparFormulario();

    document.getElementById("meuModalRH").close();

    alert("Funcionário cadastrado!");
  });
}

// ======================================
// LISTAR FUNCIONÁRIOS
// ======================================

async function carregarFuncionarios() {
  const funcionarios = await API.get("/api/rh");

  if (!funcionarios) return;

  const ultimo = funcionarios[funcionarios.length - 1];

  if (!ultimo) return;

  atualizarFicha(ultimo);
}

// ======================================
// EXIBIR FUNCIONÁRIO
// ======================================

function atualizarFicha(funcionario) {
  const nome = document.getElementById("funcionario-RH");

  const cargo = document.getElementById("cargo-RH");

  const data = document.querySelector("#date-rh p");

  if (nome) {
    nome.textContent = funcionario.nome;
  }

  if (cargo) {
    cargo.textContent = funcionario.funcao;
  }

  if (data) {
    const dataFormatada = new Date(funcionario.admissao).toLocaleDateString(
      "pt-BR",
    );

    data.textContent = dataFormatada;
  }
}

// ======================================
// LIMPAR FORMULÁRIO
// ======================================

function limparFormulario() {
  document.getElementById("funcionario-cad").value = "";

  document.getElementById("funcao-cad").value = "";

  document.getElementById("data-cad").value = "";
}
