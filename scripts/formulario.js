const selectProduto = document.querySelector("#produto");

produtos.forEach((produto) => {
  const opcao = document.createElement("option");
  opcao.value = produto.id;
  opcao.textContent = produto.nome;
  selectProduto.appendChild(opcao);
});

// Rodapé
const ano = new Date().getFullYear();
document.querySelector("#direitos").textContent = `© ${ano} 🚘 Tiago Fernandes 💻 Brasil`;

const modificado = new Date(document.lastModified);
const dataHora = modificado.toLocaleString("pt-BR").replace(",", "");
document.querySelector("#modificacao").textContent = `Última modificação: ${dataHora}`;