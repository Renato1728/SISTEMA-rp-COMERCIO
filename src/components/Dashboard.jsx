import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";


export default function Dashboard() {
  const [totalProdutos, setTotalProdutos] = useState(0);
  const [totalClientes, setTotalClientes] = useState(0);
  const [totalVendas, setTotalVendas] = useState(0);
  const [faturamentoTotal, setFaturamentoTotal] = useState(0);
   const [estoqueBaixo, setEstoqueBaixo] = useState(0);
  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    let total = 0;
vendas.forEach((doc) => {
  const venda = doc.data();
  total += Number(venda.total || 0);
});

setFaturamentoTotal(total);
    const produtos = await getDocs(collection(db, "produtos"));
    const clientes = await getDocs(collection(db, "clientes"));
    const vendas = await getDocs(collection(db, "vendas"))
    

    setTotalProdutos(produtos.size);
    setTotalClientes(clientes.size);
    setTotalVendas(vendas.size);
  }

  return (
    <div className="dashboard">

      <h1>📊 Dashboard RP COMÉRCIO</h1>

      <div className="cards">

        <div className="card">
          <h3>📦 Produtos</h3>
          <h1>{totalProdutos}</h1>
        </div>
<div className="card">
  <h3>⚠️ Estoque Baixo</h3>
  <h1>{estoqueBaixo}</h1>
</div>
        <div className="card">
          <h3>👥 Clientes</h3>
          <h1>{totalClientes}</h1>
        </div>
<div className="card">
  <h3>💰 Faturamento</h3>
  <h1>R$ {faturamentoTotal.toFixed(2)}</h1>
</div>
        <div className="card">
          <h3>🛒 Vendas</h3>
          <h1>{totalVendas}</h1>
        </div>

      </div>

    </div>
  );
}