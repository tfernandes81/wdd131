const selectProduto = document.querySelector("#produto");

produtos.forEach((produto) => {
  const opcao = document.createElement("option");
  opcao.value = produto.id;
  opcao.textContent = produto.nome;
  selectProduto.appendChild(opcao);
});