import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Principal() {
  const [dados, setDados] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function buscarDados() {
      const user = auth.currentUser;

      if (!user) {
        navigate("/");
        return;
      }

      const ref = doc(db, "usuarios", user.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setDados(snap.data());
      }
    }

    buscarDados();
  }, [navigate]);

  async function sair() {
    await signOut(auth);
    navigate("/");
  }

  return (
    <div>
      <h1>Bem-vindo</h1>

      {dados ? (
        <div>
          <h2>{dados.nome} {dados.sobrenome}</h2>
          <p>Email: {dados.email}</p>
          <p>Data de nascimento: {dados.dataNascimento}</p>
        </div>
      ) : (
        <p>Carregando...</p>
      )}

      <button onClick={sair}>Sair</button>
    </div>
  );
}

export default Principal;