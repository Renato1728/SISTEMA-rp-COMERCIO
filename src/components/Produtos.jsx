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
  const [produtos, setProdutos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [pesquisa, setPesquisa] = useState("");

  async function carregarProdutos() {
    const dados = await getDocs(collection(db, "produtos"));

    const lista = dados.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setProdutos(lista);
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function salvarProduto() {
    if (!nome || !preco || !estoque) {
      alert("Preencha todos os campos");
      return;
    }

    await addDoc(collection(db, "produtos"), {
      nome,
      preco,
      estoque,
    });

    limparCampos();
    carregarProdutos();
  }

  async function atualizarProduto() {
    await updateDoc(doc(db, "produtos", editandoId), {
      nome,
      preco,
      estoque,
    });

    limparCampos();
    carregarProdutos();
  }

  async function excluirProduto(id) {
    await deleteDoc(doc(db, "produtos", id));
    carregarProdutos();
  }

  function limparCampos() {
    setNome("");
    setPreco("");
    setEstoque("");
    setEditandoId(null);
  }

  return (
    <div className="card">
      <h2>📦 Cadastro de Produtos</h2>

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

      <button
        className="botao"
        onClick={editandoId ? atualizarProduto : salvarProduto}
      >
        {editandoId ? "Atualizar Produto" : "Salvar Produto"}
      </button>

      {editandoId && (
        <button
          className="botao"
          onClick={limparCampos}
          style={{ marginLeft: "10px" }}
        >
          Cancelar
        </button>
      )}

      <hr />

      <input
        type="text"
        placeholder="Pesquisar produto..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />

      <h3>Produtos cadastrados</h3>

      {produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        produtos
          .filter((produto) =>
            produto.nome.toLowerCase().includes(pesquisa.toLowerCase())
          )
          .map((produto) => (
            <div key={produto.id} className="card">
              <strong>{produto.nome}</strong>
              <br />
              Preço: R$ {produto.preco}
              <br />
              Estoque: {produto.estoque}
              <br />
              <br />

              <button
                className="botao"
                onClick={() => {
                  setNome(produto.nome);
                  setPreco(produto.preco);
                  setEstoque(produto.estoque);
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
          ))
      )}
    </div>
  );
}

export default Produtos;