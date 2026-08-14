// ======================================
// OFICINA
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarOficina();
});

function iniciarOficina() {
  configurarModal();
  configurarCadastro();
  carregarOrdensServico();
}

// ======================================
// MODAL
// ======================================

function configurarModal() {
  const modal = document.getElementById("meuModalOficina");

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
// CADASTRAR OS
// ======================================

function configurarCadastro() {
  const btn = document.getElementById("finalizar-cadastro");

  if (!btn) return;

  btn.addEventListener("click", async () => {
    const cliente = document.getElementById("cliente-OS").value;

    const modelo = document.getElementById("modelo-os-input").value;

    const status = document.getElementById("OS-select").value;

    if (!cliente || !modelo || !status) {
      alert("Preencha todos os campos.");
      return;
    }

    const ordemServico = await API.post("/api/oficina", {
      cliente,
      modelo,
      status,
    });

    if (!ordemServico) {
      alert("Erro ao criar OS.");
      return;
    }

    atualizarFicha(ordemServico);

    limparFormulario();

    document.getElementById("meuModalOficina").close();

    alert("Ordem de serviço criada!");
  });
}

// ======================================
// LISTAR OS
// ======================================

async function carregarOrdensServico() {
  const lista = await API.get("/api/oficina");

  if (!lista) return;

  const ultimaOS = lista[lista.length - 1];

  if (!ultimaOS) return;

  atualizarFicha(ultimaOS);
}

// ======================================
// EXIBIR OS
// ======================================

function atualizarFicha(os) {
  const cliente = document.querySelector("#Cliente-OS p");

  const modelo = document.querySelector("#modelo-OS p");

  const status = document.getElementById("em-revisao");

  if (cliente) {
    cliente.textContent = os.cliente;
  }

  if (modelo) {
    modelo.textContent = os.modelo;
  }

  if (status) {
    status.innerHTML = `
      <option selected>
        ${os.status}
      </option>
    `;
  }
}

// ======================================
// LIMPAR FORMULÁRIO
// ======================================

function limparFormulario() {
  document.getElementById("cliente-OS").value = "";

  document.getElementById("modelo-OS").value = "";

  document.getElementById("OS-select").value = "";
}
