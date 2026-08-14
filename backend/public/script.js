// =========================================================================
// INTRANET CONCESSIONÁRIA — script.js
// Importar em todas as páginas: <script src="script.js" defer></script>
// =========================================================================

// -------------------------------------------------------------------------
// UTILITÁRIO: abre/fecha qualquer <dialog> dado um botão de abertura e um de
// fechamento. Usamos isso para todos os modais do sistema.
// -------------------------------------------------------------------------
function bindModal(openId, modalId, closeIds = []) {
  const modal = document.getElementById(modalId);
  const openBtn = document.getElementById(openId);

  if (!modal || !openBtn) return;

  openBtn.addEventListener("click", () => modal.showModal());

  closeIds.forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", () => modal.close());
  });

  // Clicar fora do conteúdo do dialog também fecha
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
}

// =========================================================================
// CLIENTES (clientes.html)
// =========================================================================
function initClientes() {
  if (!document.getElementById("add-client-button")) return;

  bindModal("add-client-button", "meuModal", [
    "fecharModal",
    "cancelarCliente",
  ]);

  const salvarBtn = document.getElementById("salvarCliente");
  if (salvarBtn) {
    salvarBtn.addEventListener("click", () => {
      const nome = document.getElementById("nome")?.value.trim();
      const cpf = document.getElementById("cpf")?.value.trim();
      const telefone = document.getElementById("telefone")?.value.trim();

      if (!nome || !cpf || !telefone) {
        alert("Preencha Nome, CPF e Telefone antes de salvar.");
        return;
      }

      // Atualiza a ficha de exibição na página
      const nameEl = document.getElementById("name-client");
      const cpfEl = document.getElementById("cpf-client");
      const phoneEl = document.getElementById("phone-client");

      if (nameEl) nameEl.textContent = nome;
      if (cpfEl) cpfEl.textContent = cpf;
      if (phoneEl) phoneEl.textContent = telefone;

      document.getElementById("meuModal").close();
    });
  }

  // Pesquisa (filtro simples por nome — expansível via Supabase futuramente)
  const searchBtn = document.getElementById("search-button");
  const searchInput = document.getElementById("search-input");
  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
      const termo = searchInput.value.trim().toLowerCase();
      const nomeExibido = document
        .getElementById("name-client")
        ?.textContent.toLowerCase();
      const ficha = document.getElementById("show-clients");
      if (!ficha) return;
      ficha.style.opacity = nomeExibido?.includes(termo) ? "1" : "0.3";
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") searchBtn.click();
    });
  }
}

// =========================================================================
// VENDAS (vendas.html)
// =========================================================================
function initVendas() {
  if (!document.getElementById("meuModalVendas")) return;

  bindModal("add-sale-button", "meuModalVendas", [
    "fecharModal",
    "cancelarCliente",
  ]);

  const finalizarBtn = document.getElementById("finalizar-venda");
  if (finalizarBtn) {
    finalizarBtn.addEventListener("click", () => {
      const cliente = document.getElementById("cliente-select")?.value.trim();
      const moto = document.getElementById("moto-select")?.value.trim();
      const valor = document.getElementById("valor-venda")?.value.trim();

      if (!cliente || !moto || !valor) {
        alert("Selecione Cliente, Moto e informe o Valor.");
        return;
      }

      document.getElementById("name-client").textContent = cliente;
      document.getElementById("moto-Client").textContent = moto;
      document.getElementById("value-Client").textContent = formatBRL(valor);
      document.getElementById("date-Client").textContent =
        new Date().toLocaleDateString("pt-BR");

      document.getElementById("meuModalVendas").close();
    });
  }
}

// =========================================================================
// ESTOQUE (estoque.html)
// =========================================================================
function initEstoque() {
  if (!document.getElementById("meuModalEstoque")) return;

  bindModal("add-sale-button", "meuModalEstoque", ["fecharModal"]);

  const finalizarBtn = document.getElementById("finalizar-cadastro");
  if (finalizarBtn) {
    finalizarBtn.addEventListener("click", () => {
      const modelo = document.getElementById("modelo-estoque")?.value.trim();
      const cor = document.getElementById("cor-estoque")?.value.trim();
      const ano = document.getElementById("ano-estoque")?.value.trim();
      const status =
        document.getElementById("status-select")?.value || "Disponível";

      if (!modelo || !cor || !ano) {
        alert("Preencha Modelo, Cor e Ano.");
        return;
      }

      // Atualiza os campos de exibição
      // (os ids de exibição e de input têm o mesmo nome no HTML original — corrigir no HTML é ideal,
      //  mas aqui buscamos pelo contexto do pai para distinguir)
      const secao = document.getElementById("show-estoque");
      if (secao) {
        secao.querySelectorAll("p").forEach((p, i) => {
          if (i === 0) p.textContent = modelo;
          if (i === 1) p.textContent = cor;
          if (i === 2) p.textContent = ano;
          if (i === 3) p.textContent = status;
        });
      }

      document.getElementById("meuModalEstoque").close();
    });
  }
}

// =========================================================================
// OFICINA (oficina.html)
// =========================================================================
function initOficina() {
  if (!document.getElementById("meuModalOficina")) return;

  bindModal("add-sale-button", "meuModalOficina", ["fecharModal"]);

  const finalizarBtn = document.getElementById("finalizar-cadastro");
  if (finalizarBtn) {
    finalizarBtn.addEventListener("click", () => {
      const cliente = document.getElementById("cliente-OS")?.value.trim();
      const modelo = document.getElementById("modelo-OS")?.value.trim();

      if (!cliente || !modelo) {
        alert("Preencha Cliente e Modelo.");
        return;
      }

      const secao = document.getElementById("show-OS");
      if (secao) {
        secao.querySelectorAll("p").forEach((p, i) => {
          if (i === 0) p.textContent = cliente;
          if (i === 1) p.textContent = modelo;
        });
      }

      document.getElementById("meuModalOficina").close();
    });
  }
}

// =========================================================================
// RH (rh.html)
// =========================================================================
function initRH() {
  if (!document.getElementById("meuModalRH")) return;

  // suporte.html também usa meuModalRH — distinguimos pelo botão de ação
  const isRH = !!document.getElementById("funcionario-cad");
  if (!isRH) return;

  bindModal("add-sale-button", "meuModalRH", ["fecharModal"]);

  const finalizarBtn = document.getElementById("finalizar-cadastro");
  if (finalizarBtn) {
    finalizarBtn.addEventListener("click", () => {
      const nome = document.getElementById("funcionario-cad")?.value.trim();
      const funcao = document.getElementById("funcao-cad")?.value.trim();
      const data = document.getElementById("data-cad")?.value;

      if (!nome || !funcao) {
        alert("Preencha Nome e Função.");
        return;
      }

      document.getElementById("funcionario-RH").textContent = nome;
      document.getElementById("cargo-RH").textContent = funcao;

      const dataParagraph = document
        .getElementById("date-rh")
        ?.querySelector("p");
      if (dataParagraph && data) dataParagraph.textContent = formatDate(data);

      document.getElementById("meuModalRH").close();
    });
  }
}

// =========================================================================
// SUPORTE (suporte.html)
// =========================================================================
function initSuporte() {
  if (!document.getElementById("meuModalSUP")) return;

  const isSuporte = !!document.getElementById("descricao-sup");
  if (!isSuporte) return;

  bindModal("add-sale-button", "meuModalSUP", ["fecharModal"]);

  const finalizarBtn = document.getElementById("finalizar-cadastro");
  if (finalizarBtn) {
    finalizarBtn.addEventListener("click", () => {
      const descricao = document.getElementById("descricao-sup")?.value.trim();

      if (!descricao) {
        alert("Descreva o problema antes de abrir o chamado.");
        return;
      }

      const descEl = document.getElementById("Descri-SUP");
      if (descEl) descEl.textContent = descricao;

      const dataEl = document.getElementById("date-rh")?.querySelector("p");
      if (dataEl) dataEl.textContent = new Date().toLocaleDateString("pt-BR");

      document.getElementById("meuModalSUP").close();
    });
  }
}

// =========================================================================
// UTILITÁRIOS
// =========================================================================
function formatBRL(valor) {
  const num = parseFloat(valor);
  if (isNaN(num)) return valor;
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(isoDate) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-");
  return `${d}/${m}/${y}`;
}

// =========================================================================
// INICIALIZAÇÃO — roda o que for relevante para a página atual
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initClientes();
  initVendas();
  initEstoque();
  initOficina();
  initRH();
  initSuporte();
});
