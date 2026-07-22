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

function CadastroCliente() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cidade, setCidade] = useState("");
  const [clientes, setClientes] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [pesquisa, setPesquisa] = useState("");

  useEffect(() => {
    carregarClientes();
  }, []);

  async function carregarClientes() {
    const dados = await getDocs(collection(db, "clientes"));

    const lista = dados.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setClientes(lista);
  }

  async function salvarCliente() {
    if (!nome || !telefone || !cidade) {
      alert("Preencha todos os campos.");
      return;
    }

    await addDoc(collection(db, "clientes"), {
      nome,
      telefone,
      cidade,
    });

    limparCampos();
    carregarClientes();
  }

  async function atualizarCliente() {
    await updateDoc(doc(db, "clientes", editandoId), {
      nome,
      telefone,
      cidade,
    });

    limparCampos();
    carregarClientes();
  }

  async function excluirCliente(id) {
    await deleteDoc(doc(db, "clientes", id));
    carregarClientes();
  }

  function limparCampos() {
    setNome("");
    setTelefone("");
    setCidade("");
    setEditandoId(null);
  }

  return (
    <div className="card">
      <h2>👥 Cadastro de Clientes</h2>

      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="text"
        placeholder="Telefone"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />

      <input
        type="text"
        placeholder="Cidade"
        value={cidade}
        onChange={(e) => setCidade(e.target.value)}
      />

      <button
        className="botao"
        onClick={editandoId ? atualizarCliente : salvarCliente}
      >
        {editandoId ? "Atualizar Cliente" : "Salvar Cliente"}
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
        placeholder="Pesquisar cliente..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />

      <h3>Clientes cadastrados</h3>

      {clientes
        .filter((cliente) =>
          cliente.nome.toLowerCase().includes(pesquisa.toLowerCase())
        )
        .map((cliente) => (
          <div key={cliente.id} className="card">
            <strong>{cliente.nome}</strong>
            <br />
            📞 {cliente.telefone}
            <br />
            📍 {cliente.cidade}
            <br />
            <br />

            <button
              className="botao"
              onClick={() => {
                setNome(cliente.nome);
                setTelefone(cliente.telefone);
                setCidade(cliente.cidade);
                setEditandoId(cliente.id);
              }}
            >
              Editar
            </button>

            <button
              className="botao"
              style={{ marginLeft: "10px" }}
              onClick={() => excluirCliente(cliente.id)}
            >
              Excluir
            </button>
          </div>
        ))}
    </div>
  );
}

export default CadastroCliente;