import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function Dashboard() {
  const [totalProdutos, setTotalProdutos] = useState(0);
  const [totalClientes, setTotalClientes] = useState(0);
  const [totalVendas, setTotalVendas] = useState(0);
  const [faturamentoTotal, setFaturamentoTotal] = useState(0);
  const [estoqueBaixo, setEstoqueBaixo] = useState(0);
  const [faturamentoHoje, setFaturamentoHoje] = useState(0);
  const [faturamentoMes, setFaturamentoMes] = useState(0);
  const [dadosGrafico, setDadosGrafico] = useState([]);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    const produtos = await getDocs(collection(db, "produtos"));
    const clientes = await getDocs(collection(db, "clientes"));
    const vendas = await getDocs(collection(db, "vendas"));

    let total = 0;
    let baixo = 0;
    let hoje = 0;
    let mes = 0;

    const vendasPorDia = {};

    const dataAtual = new Date();

    vendas.forEach((doc) => {
      const venda = doc.data();
      const valor = Number(venda.total || 0);

      total += valor;

      if (venda.data) {
        const dataVenda = venda.data.toDate
          ? venda.data.toDate()
          : new Date(venda.data);

        if (
          dataVenda.toLocaleDateString("pt-BR") ===
          dataAtual.toLocaleDateString("pt-BR")
        ) {
          hoje += valor;
        }

        if (
          dataVenda.getMonth() === dataAtual.getMonth() &&
          dataVenda.getFullYear() === dataAtual.getFullYear()
        ) {
          mes += valor;
        }

        const dia = dataVenda.toLocaleDateString("pt-BR");

        vendasPorDia[dia] = (vendasPorDia[dia] || 0) + valor;
      }
    });

    produtos.forEach((doc) => {
      if (Number(doc.data().estoque) <= 5) {
        baixo++;
      }
    });

    setTotalProdutos(produtos.size);
    setTotalClientes(clientes.size);
    setTotalVendas(vendas.size);
    setFaturamentoTotal(total);
    setFaturamentoHoje(hoje);
    setFaturamentoMes(mes);
    setEstoqueBaixo(baixo);

    setDadosGrafico(
      Object.keys(vendasPorDia).map((dia) => ({
        dia,
        vendas: vendasPorDia[dia],
      }))
    );
  }return (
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
        <h3>🛒 Vendas</h3>
        <h1>{totalVendas}</h1>
      </div>

      <div className="card">
        <h3>💰 Hoje</h3>
        <h1>R$ {faturamentoHoje.toFixed(2)}</h1>
      </div>

      <div className="card">
        <h3>📅 Este Mês</h3>
        <h1>R$ {faturamentoMes.toFixed(2)}</h1>
      </div>

      <div className="card">
        <h3>💵 Faturamento Total</h3>
        <h1>R$ {faturamentoTotal.toFixed(2)}</h1>
      </div>

    </div>

    <div className="card" style={{ marginTop: 25, padding: 20 }}>
      <h3>📈 Vendas por Dia</h3>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={dadosGrafico}>
          <XAxis dataKey="dia" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="vendas" />
        </BarChart>
      </ResponsiveContainer>
    </div>

  </div>
);
}