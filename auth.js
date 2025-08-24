function login() {
  const matricula = document.getElementById("matricula").value;
  const senha = document.getElementById("senha").value;
  firebase.auth().signInWithEmailAndPassword(matricula + "@movebuss.com", senha)
    .then(() => window.location.href = "index.html")
    .catch(e => alert("Erro no login: " + e.message));
}

function register() {
  const nome = document.getElementById("nome").value;
  const matricula = document.getElementById("matricula").value;
  const senha = document.getElementById("senha").value;
  firebase.auth().createUserWithEmailAndPassword(matricula + "@movebuss.com", senha)
    .then(userCredential => {
      const user = userCredential.user;
      return firebase.firestore().collection("users").doc(user.uid).set({
        nome: nome,
        matricula: matricula,
        admin: ["4144","70029","6266"].includes(matricula)
      });
    })
    .then(() => window.location.href = "index.html")
    .catch(e => alert("Erro no registro: " + e.message));
}

function logout() {
  firebase.auth().signOut().then(() => {
    window.location.href = "login.html";
  });
}
