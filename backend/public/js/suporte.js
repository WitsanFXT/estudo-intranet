// ======================================
// SUPORTE
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarSuporte();
});

function iniciarSuporte() {
  configurarModal();
  configurarCadastro();
  carregarChamados();
}

// ======================================
// MODAL
// ======================================

function configurarModal() {
  const modal = document.getElementById("meuModalSUP");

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
// CADASTRO DE CHAMADO
// ======================================

function configurarCadastro() {
  const btn = document.getElementById("finalizar-cadastro");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const descricao = document.getElementById("descricao-sup").value;

    const status = document.getElementById("status-sup").value;

    const data = document.getElementById("data-cad").value;

    if (!descricao || !status || !data) {
      alert("Preencha todos os campos.");
      return;
    }

    const chamado = await API.post("/api/chamados", {
      descricao,
      status,
      data,
    });

    if (!chamado) {
      alert("Erro ao criar chamado.");
      return;
    }

    atualizarFicha(chamado);

    limparFormulario();

    document.getElementById("meuModalSUP").close();

    alert("Chamado criado com sucesso!");
  });
}

// ======================================
// LISTAR CHAMADOS
// ======================================

async function carregarChamados() {
  const chamados = await API.get("/api/chamados");

  if (!chamados) return;

  const ultimo = chamados[chamados.length - 1];

  if (!ultimo) return;

  atualizarFicha(ultimo);
}

// ======================================
// EXIBIR CHAMADO
// ======================================

function atualizarFicha(chamado) {
  const codigo = document.getElementById("codigo-sup");

  const descricao = document.getElementById("Descri-SUP");

  const data = document.querySelector("#date-rh p");

  const status = document.getElementById("sup-resolvido");

  if (codigo) {
    codigo.textContent = "#" + chamado.id;
  }

  if (descricao) {
    descricao.textContent = chamado.descricao;
  }

  if (data) {
    const dataFormatada = new Date(chamado.data).toLocaleDateString("pt-BR");

    data.textContent = dataFormatada;
  }

  if (status) {
    status.innerHTML = `
      <option selected>
        ${chamado.status}
      </option>
    `;
  }
}

// ======================================
// LIMPAR FORMULÁRIO
// ======================================

function limparFormulario() {
  document.getElementById("descricao-sup").value = "";

  document.getElementById("status-sup").value = "Aberto";

  document.getElementById("data-cad").value = "";
}
