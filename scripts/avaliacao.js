const params = new URLSearchParams(window.location.search);
const resumo = document.querySelector("#resumo");
const contador = document.querySelector("#contador");

function formatarData(iso) {
  // Evita problemas de fuso horário ao não usar new Date("yyyy-mm-dd")
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function adicionarItem(lista, titulo, valor) {
  const dt = document.createElement("dt");
  dt.textContent = titulo;
  const dd = document.createElement("dd");
  if (valor instanceof Node) {
    dd.appendChild(valor);
  } else {
    dd.textContent = valor;
  }
  lista.append(dt, dd);
}

const idProduto = params.get("produto");
const produto = produtos.find((p) => p.id === idProduto);

if (!produto) {
  resumo.innerHTML = "";
  const msg = document.createElement("p");
  msg.textContent = "Nenhuma avaliação foi recebida. Preencha o formulário para enviar uma.";
  resumo.appendChild(msg);
  contador.textContent = "";
} else {
  // Conta apenas cargas bem-sucedidas após o envio do formulário
  const total = Number(localStorage.getItem("totalAvaliacoes") || 0) + 1;
  localStorage.setItem("totalAvaliacoes", total);

  const nota = Number(params.get("classificacao")) || 0;
  const estrelas = document.createElement("span");
  estrelas.className = "estrela-res";
  estrelas.setAttribute("aria-label", `${nota} de 5 estrelas`);
  estrelas.textContent = "★".repeat(nota) + "☆".repeat(5 - nota);

  const recursos = params.getAll("recursos");
  const lista = document.createElement("dl");

  adicionarItem(lista, "Produto", produto.nome);
  adicionarItem(lista, "Classificação geral", estrelas);
  adicionarItem(lista, "Data de instalação", formatarData(params.get("data_instalacao") || ""));
  adicionarItem(lista, "Recursos úteis", recursos.length ? recursos.join(", ") : "Nenhum selecionado");
  adicionarItem(lista, "Avaliação escrita", params.get("avaliacao_escrita") || "Não informada");
  adicionarItem(lista, "Nome", params.get("nome_usuario") || "Anônimo");

  const titulo = document.createElement("h2");
  titulo.textContent = "Obrigado pela sua avaliação!";
  resumo.replaceChildren(titulo, lista);

  contador.textContent = total === 1
    ? "Esta é a sua primeira avaliação concluída."
    : `Você já concluiu ${total} avaliações.`;
}

// Rodapé
const ano = new Date().getFullYear();
document.querySelector("#direitos").textContent = `© ${ano} 🚘 Tiago Fernandes 💻 Brasil`;

const modificado = new Date(document.lastModified);
const dataHora = modificado.toLocaleString("pt-BR").replace(",", "");
document.querySelector("#modificacao").textContent = `Última modificação: ${dataHora}`;