import { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Cadastro() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");

  const navigate = useNavigate();

  async function cadastrar(e) {
    e.preventDefault();

    try {
      const user = await createUserWithEmailAndPassword(auth, email, senha);

      await setDoc(doc(db, "usuarios", user.user.uid), {
        nome,
        sobrenome,
        dataNascimento,
        email
      });

      alert("Usuário cadastrado com sucesso!");
      navigate("/");
    } catch (error) {
      alert("Erro: " + error.message);
    }
  }

  return (
    <div>
      <h1>Cadastro</h1>

      <form onSubmit={cadastrar}>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <br />
        <input placeholder="Senha" type="password" onChange={(e) => setSenha(e.target.value)} />
        <br />
        <input placeholder="Nome" onChange={(e) => setNome(e.target.value)} />
        <br />
        <input placeholder="Sobrenome" onChange={(e) => setSobrenome(e.target.value)} />
        <br />
        <input type="date" onChange={(e) => setDataNascimento(e.target.value)} />
        <br />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}

export default Cadastro;