// 🔧 CONFIGURAÇÃO DO FIREBASE (trocaremos já já)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ⚠️ VAI SUBSTITUIR PELOS SEUS DADOS
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "simpl3d-nfc.firebaseapp.com",
  projectId: "simpl3d-nfc",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.salvar = async function () {
  const tagId = document.getElementById("tagId").value.trim();
  const responsavel = document.getElementById("responsavel").value;
  const telefone = document.getElementById("telefone").value;
  const crianca = document.getElementById("crianca").value;
  const obs = document.getElementById("obs").value;

  if (!tagId) {
    alert("Informe o ID da tag");
    return;
  }

  try {
    await setDoc(doc(db, "tags", tagId), {
      responsavel,
      telefone,
      crianca,
      obs,
      criadoEm: new Date()
    });

    document.getElementById("status").innerText = "✅ Tag salva com sucesso!";
  } catch (e) {
    console.error(e);
    document.getElementById("status").innerText = "❌ Erro ao salvar";
  }
};
