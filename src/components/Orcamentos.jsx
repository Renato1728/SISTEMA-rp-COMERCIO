import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  addDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase";


export default function Orcamentos() {
  const [orcamentos, setOrcamentos] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  useEffect(() => {
    carregarOrcamentos();
    carregarProdutos();
  }, []);

  async function carregarOrcamentos() {
    const snapshot = await getDocs(collection(db, "orcamentos"));

    const lista = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setOrcamentos(lista);
  }

  async function carregarProdutos() {
    const snapshot = await getDocs(collection(db, "produtos"));

    const lista = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setProdutos(lista);
  }async function excluirOrcamento(id) {
    if (!confirm("Deseja excluir este orçamento?")) return;

    await deleteDoc(doc(db, "orcamentos", id));
    carregarOrcamentos();
  }

  async function converterPedido(orcamento) {
    try {
      await addDoc(collection(db, "vendas"), {
        clienteId: orcamento.clienteId,
        clienteNome: orcamento.clienteNome,
        itens: orcamento.itens,
        total: orcamento.total,
        data: new Date(),
      });

      for (const item of orcamento.itens) {
        const produto = produtos.find((p) => p.id === item.id);

        if (produto) {
          await updateDoc(doc(db, "produtos", produto.id), {
            estoque:
              Number(produto.estoque) - Number(item.quantidade),
          });
        }
      }

      await updateDoc(doc(db, "orcamentos", orcamento.id), {
        status: "Pedido",
      });

      alert("Pedido convertido com sucesso!");

      carregarOrcamentos();
      carregarProdutos();
    } catch (erro) {
      alert("Erro: " + erro.message);
    }
  }

  return (
    <div className="pagina">
      <h2>📄 Orçamentos</h2>
<input
  type="text"
  placeholder="Pesquisar cliente..."
  value={pesquisa}
  onChange={(e) => setPesquisa(e.target.value)}
  style={{
    width: "300px",
    padding: "8px",
    margin: "15px 0",
  }}
/>
      {orcamentos.length === 0 ? (
        <p>Nenhum orçamento encontrado.</p>
      ) : (
        <table width="100%">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Total</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
  {orcamentos
    .filter((orcamento) =>
      orcamento.clienteNome
        ?.toLowerCase()
        .includes(pesquisa.toLowerCase())
    )
    .map((orcamento) => (
              <tr key={orcamento.id}>
                <td>{orcamento.clienteNome}</td>
                <td>R$ {Number(orcamento.total).toFixed(2)}</td>
                <td>{orcamento.status}</td>
                <td>
                  {orcamento.status === "Orçamento" && (
                    <button
                      onClick={() => converterPedido(orcamento)}
                    >
                      Converter em Pedido
                    </button>
                  )}

    <button
  onClick={() => {
    if (window.confirm("Deseja realmente excluir este orçamento?")) {
      excluirOrcamento(orcamento.id);
    }
  }}
  style={{ marginLeft: 8 }}
>
  Excluir
</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}