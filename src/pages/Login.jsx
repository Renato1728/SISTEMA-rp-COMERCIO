import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function entrar() {
  try {
    await signInWithEmailAndPassword(auth, email, senha);
    localStorage.setItem("logado", "true");
    alert("Login realizado!");
    window.location.reload();
  } catch (error) {
    console.log(error.code);
    console.log(error.message);
    alert(error.code + "\n" + error.message);
  }
}

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f4f4f4"
    }}>
      <div style={{
        width: "350px",
        padding: "30px",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)"
      }}>
        <h2>RP COMÉRCIO</h2>

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
        />

        <button
          onClick={entrar}
          style={{
            width: "100%",
            padding: "10px",
            background: "#0066cc",
            color: "#fff",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Entrar
        </button>
      </div>
    </div>
  );
}

export default Login;