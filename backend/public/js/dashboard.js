// ======================================
// DASHBOARD
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarDashboard();
});

async function iniciarDashboard() {
  await carregarMetricas();
  await carregarUltimaVenda();
  carregarAvisos();
}

// ======================================
// MÉTRICAS
// ======================================

async function carregarMetricas() {
  try {
    const dashboard = await API.get("/api/dashboard");

    if (!dashboard) return;

    const vendasCard = document.querySelector("#vendas p");

    const clientesCard = document.querySelector("#clientes p");

    const metasCard = document.querySelector("#metas p");

    if (vendasCard) {
      vendasCard.textContent = dashboard.vendas;
    }

    if (clientesCard) {
      clientesCard.textContent = dashboard.clientes;
    }

    if (metasCard) {
      const metaMensal = 20;

      const percentual = Math.round((dashboard.vendas / metaMensal) * 100);

      metasCard.textContent = `${percentual}%`;
    }
  } catch (erro) {
    console.error("Erro ao carregar dashboard:", erro);
  }
}

// ======================================
// ÚLTIMA VENDA
// ======================================

async function carregarUltimaVenda() {
  try {
    const vendas = await API.get("/api/vendas");

    const tabela = document.querySelector("#content-ultima-vendas table");

    if (!tabela) return;

    if (!vendas || vendas.length === 0) {
      tabela.innerHTML = `
        <tr>
          <th>Cliente</th>
          <th>Moto</th>
          <th>Data</th>
        </tr>
        <tr>
          <td colspan="3">
            Nenhuma venda registrada
          </td>
        </tr>
      `;

      return;
    }

    const ultimaVenda = vendas[vendas.length - 1];

    tabela.innerHTML = `
      <tr>
        <th>Cliente</th>
        <th>Moto</th>
        <th>Data</th>
      </tr>

      <tr>
        <td>${ultimaVenda.cliente}</td>
        <td>${ultimaVenda.moto}</td>
        <td>${ultimaVenda.data}</td>
      </tr>
    `;
  } catch (erro) {
    console.error("Erro ao carregar vendas:", erro);
  }
}

// ======================================
// AVISOS
// ======================================

function carregarAvisos() {
  const avisos = document.getElementById("content-avisos");

  if (!avisos) return;

  avisos.innerHTML = `
    <ul>
      <li>
        Sistema da intranet online.
      </li>

      <li>
        Nenhum chamado pendente.
      </li>

      <li>
        Estoque sincronizado.
      </li>
    </ul>
  `;
}

// ======================================
// ATUALIZAÇÃO AUTOMÁTICA
// ======================================

setInterval(() => {
  carregarMetricas();
  carregarUltimaVenda();
}, 10000);
