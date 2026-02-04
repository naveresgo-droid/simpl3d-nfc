firebase.initializeApp({
  apiKey: "AIzaSyBWPZsyVoouCVMOMWeuF0sXzbW74-SZDUA",
  projectId: "simpl3d-nfc"
});

const db = firebase.firestore();

function carregarTag() {
  const tagId = document.getElementById("tagId").value.trim();
  if (!tagId) return;

  db.collection("tags").doc(tagId).get()
    .then(doc => {
      if (!doc.exists) {
        console.log("Tag nova, nenhum dado carregado");
        return;
      }

      const d = doc.data();

      document.getElementById("responsavel1").value = d.responsavel1 || "";
      document.getElementById("telefone1").value = d.telefone1 || "";
      document.getElementById("responsavel2").value = d.responsavel2 || "";
      document.getElementById("telefone2").value = d.telefone2 || "";
      document.getElementById("crianca").value = d.crianca || "";
      document.getElementById("observacoes").value = d.observacoes || "";

      document.getElementById("ativo").value =
        d.ativo === false ? "false" : "true";
    })
    .catch(err => console.error(err));
}

function salvar() {
  const tagId = document.getElementById("tagId").value.trim();
  if (!tagId) {
    alert("Informe o ID da tag");
    return;
  }

  const dados = {
    responsavel1: document.getElementById("responsavel1").value || "",
    telefone1: document.getElementById("telefone1").value || "",
    responsavel2: document.getElementById("responsavel2").value || "",
    telefone2: document.getElementById("telefone2").value || "",
    crianca: document.getElementById("crianca").value || "",
    observacoes: document.getElementById("observacoes").value || "",
    ativo: document.getElementById("ativo").value === "true"
  };

  db.collection("tags").doc(tagId).set(dados, { merge: true })
    .then(() => alert("Tag salva com sucesso"))
    .catch(err => {
      console.error(err);
      alert("Erro ao salvar");
    });
}
