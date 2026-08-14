const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const clientes = [];
const vendas = [];
const estoque = [];
const oficina = [];
const funcionarios = [];
const chamados = [];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

app.get("/clientes", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "clientes.html"));
});

app.get("/vendas", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "vendas.html"));
});

app.get("/estoque", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "estoque.html"));
});

app.get("/oficina", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "oficina.html"));
});

app.get("/financeiro", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "financeiro.html"));
});

app.get("/rh", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "rh.html"));
});

app.get("/suporte", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "suporte.html"));
});

app.get("/api/dashboard", (req, res) => {
  const metaMensal = 20;

  const percentualMeta = Math.round((vendas.length / metaMensal) * 100);

  res.json({
    clientes: clientes.length,
    vendas: vendas.length,
    estoque: estoque.length,
    funcionarios: funcionarios.length,
    percentualMeta,
  });
});

app.get("/api/clientes", (req, res) => {
  res.json(clientes);
});

app.post("/api/clientes", (req, res) => {
  const cliente = {
    id: Date.now(),
    ...req.body,
  };

  clientes.push(cliente);

  res.status(201).json(cliente);
});

app.get("/api/vendas", (req, res) => {
  res.json(vendas);
});

app.post("/api/vendas", (req, res) => {
  const venda = {
    id: Date.now(),
    data: new Date().toLocaleDateString("pt-BR"),
    ...req.body,
  };

  vendas.push(venda);

  res.status(201).json(venda);
});

app.get("/api/estoque", (req, res) => {
  res.json(estoque);
});

app.post("/api/estoque", (req, res) => {
  const moto = {
    id: Date.now(),
    ...req.body,
  };

  estoque.push(moto);

  res.status(201).json(moto);
});

app.get("/api/oficina", (req, res) => {
  res.json(oficina);
});

app.post("/api/oficina", (req, res) => {
  const os = {
    id: Date.now(),
    ...req.body,
  };

  oficina.push(os);

  res.status(201).json(os);
});

app.get("/api/rh", (req, res) => {
  res.json(funcionarios);
});

app.post("/api/rh", (req, res) => {
  const funcionario = {
    id: Date.now(),
    ...req.body,
  };

  funcionarios.push(funcionario);

  res.status(201).json(funcionario);
});

app.get("/api/chamados", (req, res) => {
  res.json(chamados);
});

app.post("/api/chamados", (req, res) => {
  const chamado = {
    id: Date.now(),
    ...req.body,
  };

  chamados.push(chamado);

  res.status(201).json(chamado);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor rodando em http://localhost:3000");
});
