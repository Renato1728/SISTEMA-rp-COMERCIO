import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";
import { gerarOrcamento } from "./OrcamentoPDF";

export default function Carrinho() {
  const [clientes, setClientes] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [clienteSelecionado, setClienteSelecionado] = useState("");
  const [produtoSelecionado, setProdutoSelecionado] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [itensCarrinho, setItensCarrinho] = useState([]);
  const [pesquisaProduto, setPesquisaProduto] = useState("");
  useEffect(() => {
    carregarClientes();
    carregarProdutos();
  }, []);

  async function carregarClientes() {
    const snapshot = await getDocs(collection(db, "clientes"));

    setClientes(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  }

  async function carregarProdutos() {
    const snapshot = await getDocs(collection(db, "produtos"));

    setProdutos(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  }

  function adicionarCarrinho() {
    if (!produtoSelecionado) {
      alert("Selecione um produto.");
      return;
    }

    const produto = produtos.find(
      (p) => p.id === produtoSelecionado
    );

    if (!produto) return;

    if (Number(produto.estoque) < Number(quantidade)) {
      alert("Estoque insuficiente.");
      return;
    }

    setItensCarrinho([
      ...itensCarrinho,
      {
        id: produto.id,
        produto: produto.nome,
        quantidade: Number(quantidade),
        preco: Number(produto.preco),
        total: Number(produto.preco) * Number(quantidade),
      },
    ]);

    setProdutoSelecionado("");
    setQuantidade(1);
  }

  function removerItem(index) {
    const lista = [...itensCarrinho];
    lista.splice(index, 1);
    setItensCarrinho(lista);
  }

  const totalVenda = itensCarrinho.reduce(
    (t, item) => t + item.total,
    0
  );
  async function salvarOrcamento() {
    if (!clienteSelecionado) {
      alert("Selecione um cliente.");
      return;
    }

    if (itensCarrinho.length === 0) {
      alert("Adicione pelo menos um produto.");
      return;
    }

    const cliente = clientes.find(
      (c) => c.id === clienteSelecionado
    );

    try {
      await addDoc(collection(db, "orcamentos"), {
        clienteId: clienteSelecionado,
        clienteNome: cliente?.nome || "",
        itens: itensCarrinho,
        total: totalVenda,
        status: "Orçamento",
        data: new Date(),
      });

      gerarOrcamento(
        cliente?.nome || "Cliente",
        itensCarrinho,
        totalVenda
      );

      alert("Orçamento salvo com sucesso!");
    } catch (erro) {
      alert("Erro ao salvar orçamento: " + erro.message);
    }
  }

  function enviarWhatsApp() {
    const cliente = clientes.find(
      (c) => c.id === clienteSelecionado
    );

    if (!cliente) {
      alert("Selecione um cliente.");
      return;
    }

    salvarOrcamento();
const listaProdutos = itensCarrinho
  .map(
    (item) =>
      `• ${item.produto}\nQtd: ${item.quantidade}\nValor: R$ ${item.total.toFixed(2)}`
  )
  .join("\n\n");

const mensagem = encodeURIComponent(
`📄 ORÇAMENTO - RP COMÉRCIO

Cliente: ${cliente.nome}

${listaProdutos}

💰 TOTAL: R$ ${totalVenda.toFixed(2)}

Obrigado pela preferência!
RP COMÉRCIO`
);
window.open(
  `https://web.whatsapp.com/send?text=${mensagem}`,
  "_blank"
);
}
  async function finalizarVenda() {
    if (!clienteSelecionado) {
      alert("Selecione um cliente.");
      return;
    }
if (itensCarrinho.length === 0) {
    alert("Adicione pelo menos um produto.");
    return;
}
const cliente = clientes.find(
  (c) => c.id === clienteSelecionado
);

try {
      await addDoc(collection(db, "vendas"), {
        clienteId: clienteSelecionado,
        clienteNome: cliente?.nome || "",
        itens: itensCarrinho,
        total: totalVenda,
        data: new Date(),
      });

      for (const item of itensCarrinho) {
        const produto = produtos.find(
          (p) => p.id === item.id
        );

        if (produto) {
          await updateDoc(doc(db, "produtos", produto.id), {
            estoque:
              Number(produto.estoque) - Number(item.quantidade),
          });
        }
      }

      alert("Venda realizada com sucesso!");

      setItensCarrinho([]);
      setClienteSelecionado("");
      setProdutoSelecionado("");
      setQuantidade(1);

      carregarProdutos();
    } catch (erro) {
      alert("Erro ao finalizar venda: " + erro.message);
    }
  }

  return (<div className="pagina">
      <h2>Carrinho de Vendas</h2>

      <label>Cliente</label>
      <select
        value={clienteSelecionado}
        onChange={(e) => setClienteSelecionado(e.target.value)}
      >
        <option value="">Selecione o cliente</option>

        {clientes.map((cliente) => (
          <option key={cliente.id} value={cliente.id}>
            {cliente.nome}
          </option>
        ))}
      </select>
<input
  type="text"
  placeholder="Pesquisar produto..."
  value={pesquisaProduto}
  onChange={(e) => setPesquisaProduto(e.target.value)}
/>

<br />
<br />
      <label>Produto</label>
      <select
        value={produtoSelecionado}
        onChange={(e) => setProdutoSelecionado(e.target.value)}
      >
        <option value="">Selecione o produto</option>

        {produtos
  .filter((produto) =>
    produto.nome
      .toLowerCase()
      .includes(pesquisaProduto.toLowerCase())
  )
  .map((produto) => (
          <option key={produto.id} value={produto.id}>
            {produto.nome}
          </option>
        ))}
      </select>

      <label>Quantidade</label>

      <input
        type="number"
        min="1"
        value={quantidade}
        onChange={(e) => setQuantidade(Number(e.target.value))}
      />

      <button className="botao" onClick={adicionarCarrinho}>
        ➕ Adicionar ao Carrinho
      </button>

      <hr />

      <h3>Itens da Venda</h3>

      {itensCarrinho.length === 0 ? (
        <p>Nenhum produto adicionado.</p>
      ) : (
        itensCarrinho.map((item, index) => (
          <div key={index}>
            <p>
              <strong>{item.produto}</strong>
            </p>

            <p>
              {item.quantidade} × R$ {item.preco.toFixed(2)}
            </p>

            <p>
              Total: <strong>R$ {item.total.toFixed(2)}</strong>
            </p>

            <button onClick={() => removerItem(index)}>
              Remover
            </button>

            <hr />
          </div>
        ))
      )}

      <h2>Total: R$ {totalVenda.toFixed(2)}</h2>

      <button className="botao" onClick={salvarOrcamento}>
        📄 Gerar Orçamento
      </button>

      <button className="botao" onClick={enviarWhatsApp}>
        📱 Enviar WhatsApp
      </button>

      <button className="botao" onClick={finalizarVenda}>
        💾 Finalizar Venda
      </button>
    </div>
  );
}