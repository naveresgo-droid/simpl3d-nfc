firebase.initializeApp({
  apiKey: "AIzaSyBWPZsyVoouCVMOMWeuF0sXzbW74-SZDUA",
  projectId: "simpl3d-nfc"
});

const db = firebase.firestore();

const params = new URLSearchParams(window.location.search);
const tagId = params.get("id");

if (!tagId) {
  document.body.innerHTML = "<h2>ID da tag não informado</h2>";
  throw new Error("Tag ID ausente");
}

db.collection("tags").doc(tagId).get()
  .then(doc => {
    if (!doc.exists) {
      document.body.innerHTML = "<h2>Tag não encontrada</h2>";
      return;
    }

    const d = doc.data();

    // 🔒 BLOQUEIO POR STATUS
    if (d.ativo === false) {
      document.body.innerHTML = `
        <div style="
          background:#0b0f14;
          color:white;
          font-family:Arial;
          display:flex;
          align-items:center;
          justify-content:center;
          height:100vh;
          text-align:center;
          padding:20px">
          <div>
            <h2>Tag desativada</h2>
            <p>Entre em contato com o responsável.</p>
          </div>
        </div>
      `;
      return;
    }

    // Preencher dados
    document.getElementById("responsavel1").value = d.responsavel1 || "";
    document.getElementById("telefone1").value = d.telefone1 || "";

    document.getElementById("responsavel2").value = d.responsavel2 || "";
    document.getElementById("telefone2").value = d.telefone2 || "";

    document.getElementById("crianca").value = d.crianca || "";
    document.getElementById("observacoes").value = d.observacoes || "";

    // Ações Responsável 1
    if (d.telefone1) {
      document.getElementById("ligar1").href = `tel:${d.telefone1}`;
      document.getElementById("whats1").href = `https://wa.me/55${d.telefone1}`;
    } else {
      document.getElementById("acoes1").style.display = "none";
    }

    // Ações Responsável 2
    if (d.telefone2) {
      document.getElementById("ligar2").href = `tel:${d.telefone2}`;
      document.getElementById("whats2").href = `https://wa.me/55${d.telefone2}`;
    } else {
      document.getElementById("acoes2").style.display = "none";
    }
  })
  .catch(err => {
    console.error(err);
    document.body.innerHTML = "<h2>Erro ao carregar dados</h2>";
  });
