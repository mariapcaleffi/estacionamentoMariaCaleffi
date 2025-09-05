const API_URL = "https://estacionamento-maria-caleffi-naqxzzmxt-maria-caleffis-projects.vercel.app/estacionamento";
const container = document.getElementById("estadias-container");
const modal = document.getElementById("modal");
const form = document.getElementById("form-estadia");

// Alternar menu
function toggleMenu() {
  document.getElementById("menu").classList.toggle("hidden");
}

// Abrir e fechar modal
function abrirModal(estadia = null) {
  modal.classList.remove("hidden");
  if (estadia) {
    document.getElementById("estadia-id").value = estadia.id;
    document.getElementById("placa").value = estadia.placa;
    document.getElementById("entrada").value = estadia.entrada;
    document.getElementById("saida").value = estadia.saida;
    document.getElementById("valorHora").value = estadia.valorHora;
  } else {
    form.reset();
    document.getElementById("estadia-id").value = "";
  }
}

function fecharModal() {
  modal.classList.add("hidden");
}

// Listar estadias
async function carregarEstadias() {
  const res = await fetch(API_URL);
  const estadias = await res.json();

  container.innerHTML = "";
  estadias.forEach(estadia => {
    const total =
      ((new Date(estadia.saida) - new Date(estadia.entrada)) / (1000 * 60 * 60)) *
      estadia.valorHora;

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <strong>${estadia.placa}</strong>
      <p>Entrada: ${new Date(estadia.entrada).toLocaleString()}</p>
      <p>Saída: ${new Date(estadia.saida).toLocaleString()}</p>
      <p>Valor Hora: R$ ${estadia.valorHora.toFixed(2)}</p>
      <p><strong>Total: R$ ${total.toFixed(2)}</strong></p>
      <div class="card-actions">
        <button class="edit" onclick='abrirModal(${JSON.stringify(estadia)})'>Editar</button>
        <button class="delete" onclick="excluirEstadia(${estadia.id})">Excluir</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// Salvar ou editar estadia
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("estadia-id").value;
  const dados = {
    placa: document.getElementById("placa").value,
    entrada: document.getElementById("entrada").value,
    saida: document.getElementById("saida").value,
    valorHora: parseFloat(document.getElementById("valorHora").value),
  };

  const method = id ? "PUT" : "POST";
  const url = id ? `${API_URL}/${id}` : API_URL;

  await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });

  fecharModal();
  carregarEstadias();
});

// Excluir estadia
async function excluirEstadia(id) {
  if (!confirm("Deseja excluir esta estadia?")) return;

  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  carregarEstadias();
}

// Inicializar
carregarEstadias();
