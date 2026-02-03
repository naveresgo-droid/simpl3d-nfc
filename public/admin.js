// Firebase config (SEM IMPORT)
const firebaseConfig = {
  apiKey: "AIzaSyBWPZsyVoouCVMOMWeuF0sXzbW74-SZDUA",
  authDomain: "simpl3d-nfc.firebaseapp.com",
  projectId: "simpl3d-nfc",
};

// Inicializa Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Função GLOBAL
window.salvar = async function () {
  try {
    const tagId = document.getElementById("tagId").value.trim();

    if (!tagId) {
      alert("Informe o ID da tag");
      return;
    }

    const dados = {
      responsavel1: document.getElementById("resp1").value,
      telefone1: document.getElementById("tel1").value,
      responsavel2: document.getElementById("resp2").value,
      telefone2: document.getElementById("tel2").value,
      crianca: document.getElementById("crianca").value,
      observacoes: document.getElementById("obs").value,
      atualizadoEm: new Date(),
    };

    await db.collection("tags").doc(tagId).set(dados);

    alert("✅ Tag salva com sucesso!");
  } catch (e) {
    console.error(e);
    alert("❌ Erro ao salvar");
  }
};
