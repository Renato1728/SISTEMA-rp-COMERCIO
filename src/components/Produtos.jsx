import { useState, useEffect } from "react";
import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

function Produtos() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [estoque, setEstoque] = useState("");
  const [imagem, setImagem] = useState("");
  const [produtos, setProdutos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [pesquisa, setPesquisa] = useState("");

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function carregarProdutos() {
    const dados = await getDocs(collection(db, "produtos"));

    const lista = dados.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    setProdutos(lista);
  }async function salvarProduto() {
  if (!nome || !preco || !estoque) {
    alert("Preencha todos os campos");
    return;
  }

  await addDoc(collection(db, "produtos"), {
    nome,
    preco: Number(preco),
    estoque: Number(estoque),
    imagem,
  });

  limparCampos();
  carregarProdutos();
}

async function atualizarProduto() {
  if (!nome || !preco || !estoque) {
    alert("Preencha todos os campos");
    return;
  }

  await updateDoc(doc(db, "produtos", editandoId), {
    nome,
    preco: Number(preco),
    estoque: Number(estoque),
    imagem,
  });

  limparCampos();
  carregarProdutos();
}

async function excluirProduto(id) {
  if (!window.confirm("Deseja excluir este produto?")) return;

  await deleteDoc(doc(db, "produtos", id));
  carregarProdutos();
}

function limparCampos() {
  setNome("");
  setPreco("");
  setEstoque("");
  setImagem("");
  setEditandoId(null);
}return (
  <div className="container">
    <h2>Produtos</h2>

    <input
      type="text"
      placeholder="Pesquisar produto..."
      value={pesquisa}
      onChange={(e) => setPesquisa(e.target.value)}
    />

    <br />
    <br />

    <input
      type="text"
      placeholder="Nome do produto"
      value={nome}
      onChange={(e) => setNome(e.target.value)}
    />

    <input
      type="number"
      placeholder="Preço"
      value={preco}
      onChange={(e) => setPreco(e.target.value)}
    />

    <input
      type="number"
      placeholder="Estoque"
      value={estoque}
      onChange={(e) => setEstoque(e.target.value)}
    />

    <input
      type="text"
      placeholder="URL da imagem"
      value={imagem}
      onChange={(e) => setImagem(e.target.value)}
    />

    <br />
    <br />

    <button
      className="botao"
      onClick={editandoId ? atualizarProduto : salvarProduto}
    >
      {editandoId ? "Atualizar Produto" : "Salvar Produto"}
    </button>

    <hr />

    {produtos.length === 0 ? (
      <p>Nenhum produto cadastrado.</p>
    ) : (
      produtos
        .filter((produto) =>
          produto.nome.toLowerCase().includes(pesquisa.toLowerCase())
        )
        .map((produto) => (
  <div
    key={produto.id}
    className="card"
    style={{
      display: "flex",
      alignItems: "center",
      gap: "20px",
      padding: "15px",
      marginBottom: "15px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      background: "#fff",
    }}
  >
    {produto.imagem && (
      <img
        src={produto.imagem}
        alt={produto.nome}
        onClick={() => window.open(produto.imagem, "_blank")}
        style={{
          width: "120px",
          height: "120px",
          objectFit: "contain",
          border: "1px solid #ddd",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      />
    )}

    <div style={{ flex: 1 }}>
      <h3>{produto.nome}</h3>

      <p>
        <strong>Preço:</strong> R$ {Number(produto.preco).toFixed(2)}
      </p>

      <p>
        <strong>Estoque:</strong> {produto.estoque}
      </p>

      <button
        className="botao"
        onClick={() => {
          setNome(produto.nome);
          setPreco(produto.preco);
          setEstoque(produto.estoque);
          setImagem(produto.imagem || "");
          setEditandoId(produto.id);
        }}
      >
        Editar
      </button>

      <button
        className="botao"
        onClick={() => excluirProduto(produto.id)}
        style={{ marginLeft: "10px" }}
      >
        Excluir
      </button>
    </div>
  </div>
))
    )}
  </div>
);

}

export default Produtos;