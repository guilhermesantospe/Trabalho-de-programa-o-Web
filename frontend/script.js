const API_URL = "http://localhost:3000/dados";

const formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();
    if (usuario === "admin" && senha === "1234") {
      localStorage.setItem("usuarioLogado", usuario);
      alert("Login realizado com sucesso!");
      window.location.href = "index.html";
    } else {
      alert("Usuário ou senha incorretos!");
    }
  });
}

const usuarioLogado = localStorage.getItem("usuarioLogado");
if (!usuarioLogado && !window.location.href.includes("login.html")) {
  window.location.href = "login.html";
}

const formApi = document.getElementById("formApi");
if (formApi) {
  formApi.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const preco = document.getElementById("preco").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, preco, descricao }),
      });
      if (res.ok) {
        alert("Produto cadastrado com sucesso!");
        formApi.reset();
      } else {
        alert("Erro ao cadastrar produto.");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Erro ao conectar ao servidor.");
    }
  });
}

const lista = document.getElementById("lista");
if (lista) {
  async function carregar() {
    try {
      const res = await fetch(API_URL);
      const dados = await res.json();
      lista.innerHTML = "";
      dados.forEach((item) => {
        const li = document.createElement("li");
        li.className = "produto";
        li.innerHTML = `
          <strong>${item.nome}</strong> - R$${item.preco}<br>
          ${item.descricao}<br>
          <small>${item.autor}</small>
        `;
        lista.appendChild(li);
      });
    } catch (error) {
      lista.innerHTML = "<li>Erro ao carregar produtos.</li>";
      console.error(error);
    }
  }
  carregar();
}

const cookies = document.getElementById("cookies");
const aceitarCookies = document.getElementById("aceitarCookies");
if (cookies && aceitarCookies) {
  if (!localStorage.getItem("cookiesAceitos")) {
    cookies.style.display = "flex";
  }
  aceitarCookies.addEventListener("click", () => {
    localStorage.setItem("cookiesAceitos", "true");
    cookies.style.display = "none";
  });
}

const sair = document.getElementById("sair");
if (sair) {
  sair.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.removeItem("usuarioLogado");
    window.location.href = "login.html";
  });
}
