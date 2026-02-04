firebase.initializeApp({
  apiKey: "AIzaSyBWPZsyVoouCVMOMWeuF0sXzbW74-SZDUA",
  projectId: "simpl3d-nfc"
});

const db = firebase.firestore();

// Ler o code da URL
const params = new URLSearchParams(window.location.search);
const code = params.get("code");

if (!code) {
  document.body.innerHTML = "<h2>Código inválido</h2>";
  throw new Error("Code não informado");
}

// Buscar a tag pelo code
db.collection("tags").where("code", "==", code).limit(1).get()
  .then(snapshot => {
    if (snapshot.empty) {
      document.body.innerHTML = "<h2>Tag não encontrada</h2>";
      return;
    }

    const doc = snapshot.docs[0];
    const tagId = doc.id;
    const d = doc.data();

    // Se estiver desativada
    if (d.ativo === false) {
      document.body.innerHTML = "<h2>Tag desativada</h2>";
      return;
    }

    // Preencher campos (se já houver dados)
    document.getElementById("responsavel1").value = d.responsavel1 || "";
    document.getElementById("telefone1").value = d.telefone1 || "";
    document.getElementById("responsavel2").value = d.responsavel2 || "";
    document.getElementById("telefone2").value = d.telefone2 || "";
    document.getElementById("crianca").value = d.crianca || "";
    document.getElementById("observacoes").value = d.observacoes || "";

    // Função salvar
    window.salvar = function () {
      db.collection("tags").doc(tagId).set({
        responsavel1: document.getElementById("responsavel1").value,
        telefone1: document.getElementById("telefone1").value,
        responsavel2: document.getElementById("responsavel2").value,
        telefone2: document.getElementById("telefone2").value,
        crianca: document.getElementById("crianca").value,
        observacoes: document.getElementById("observacoes").value,
        cadastrado: true
      }, { merge: true })
      .then(() => {
        alert("Dados salvos com sucesso!");
        window.location.href = `/tag.html?id=${tagId}`;
      })
      .catch(err => {
        console.error(err);
        alert("Erro ao salvar");
      });
    };
  });
