import { useState, useEffect } from "react";
import "./App.css";
import { db } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

function App() {
  const [produto, setProduto] = useState("");
  const [valor, setValor] = useState("");
  const [estoque, setEstoque] = useState("");
  const [imagem, setImagem] = useState("");
  const [pesquisa, setPesquisa] = useState("");

  const [lista, setLista] = useState([]);
  const [carrinho, setCarrinho] = useState([]);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function carregarProdutos() {
    const snapshot = await getDocs(collection(db, "produtos"));

    const dados = [];

    snapshot.forEach((item) => {
      dados.push({
        id: item.id,
        ...item.data(),
      });
    });

    setLista(dados);
  }

  async function adicionarProduto() {
    if (!produto) {
      alert("Digite o nome do produto.");
      return;
    }

    await addDoc(collection(db, "produtos"), {
      produto,
      valor,
      estoque,
      imagem,
    });

    setProduto("");
    setValor("");
    setEstoque("");
    setImagem("");

    carregarProdutos();
  }

  async function excluirProduto(id) {
    await deleteDoc(doc(db, "produtos", id));
    carregarProdutos();
  }

  function adicionarCarrinho(item) {
    setCarrinho([...carrinho, item]);
  }

  function removerCarrinho(index) {
    const novo = [...carrinho];
    novo.splice(index, 1);
    setCarrinho(novo);
  }

  const total = carrinho.reduce(
    (soma, item) => soma + Number(item.valor),
    0
  );

  async function enviarWhatsApp() {
    if (carrinho.length === 0) {
      alert("Carrinho vazio.");
      return;
    }

    let mensagem = "🛒 *Pedido RP COMÉRCIO*\n\n";

    for (const item of carrinho) {
      mensagem += `📦 ${item.produto}\n`;
      mensagem += `💰 R$ ${item.valor}\n\n`;

      await updateDoc(doc(db, "produtos", item.id), {
        estoque: Number(item.estoque) - 1,
      });
    }

    mensagem += `💵 Total: R$ ${total.toFixed(2)}`;

    carregarProdutos();

    window.open(
      `https://wa.me/5547984727262?text=${encodeURIComponent(mensagem)}`,
      "_blank"
    );

    setCarrinho([]);
  }return (
  <div className="dashboard">

    <div className="menu-lateral">
      <h2>RP COMÉRCIO</h2>

      <button>📊 Dashboard</button>
      <button>📦 Produtos</button>
      <button>🛒 Pedidos</button>
      <button>👥 Clientes</button>
      <button>⚙ Configurações</button>
    </div>

    <div className="container">

      <div className="topo">
        <h1>RP COMÉRCIO</h1>

        <input
          className="pesquisa"
          type="text"
          placeholder="🔍 Pesquisar produto..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />
      </div>

      <div className="lista-produtos">

        {lista
          .filter((item) =>
            item.produto.toLowerCase().includes(pesquisa.toLowerCase())
          )
          .map((item) => (

            <div className="card-produto" key={item.id}>

              {item.imagem && (
                <img src={item.imagem} alt={item.produto} />
              )}

              <h3>{item.produto}</h3>

              <p>💰 R$ {item.valor}</p>

              <p>📦 Estoque: {item.estoque}</p>

              <button
                className="btn-carrinho"
                onClick={() => adicionarCarrinho(item)}
              >
                🛒 Adicionar ao Carrinho
              </button>

              <button
                className="btn-excluir"
                onClick={() => excluirProduto(item.id)}
              >
                🗑 Excluir
              </button>

            </div>

          ))}

      </div>

    </div>

    <div className="carrinho-box">
      <h2>🛒 Carrinho</h2>

      {carrinho.length === 0 ? (
        <p>Nenhum produto.</p>
      ) : (
        <>
          {carrinho.map((item, index) => (
            <div className="item-carrinho" key={index}>
              <strong>{item.produto}</strong>
              <p>R$ {item.valor}</p>

              <button
                className="btn-remover"
                onClick={() => removerCarrinho(index)}
              >
                Remover
              </button>
            </div>
          ))}

          <h3 className="total">
            Total: R$ {total.toFixed(2)}
          </h3>

          <button
            className="btn-whatsapp"
            onClick={enviarWhatsApp}
          >
            📱 Enviar Pedido
          </button>
        </>
      )}

      <div className="cadastro">

        <h2>Cadastrar Produto</h2>

        <input
          type="text"
          placeholder="Nome"
          value={produto}
          onChange={(e) => setProduto(e.target.value)}
        />

        <input
          type="number"
          placeholder="Preço"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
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

        <button onClick={adicionarProduto}>
          Salvar Produto
        </button>

      </div>

    </div>

  </div>
);

}

export default App;