import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function HistoricoVendas() {
  const [vendas, setVendas] = useState([]);

  useEffect(() => {
    carregarVendas();
  }, []);

  async function carregarVendas() {
    const snapshot = await getDocs(collection(db, "vendas"));

    const lista = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setVendas(lista);
  }

  return (
    <div className="pagina">
      <h2>Histórico de Vendas</h2>

      <table className="tabela">
        <thead>
          <tr>
            <th>Data</th>
            <th>Cliente</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {vendas.map((venda) => (
            <tr key={venda.id}>
              <td>
                {venda.data?.toDate
                  ? venda.data.toDate().toLocaleDateString("pt-BR")
                  : "-"}
              </td>

              <td>{venda.clienteNome}</td>

              <td>
                R$ {Number(venda.total || 0).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}