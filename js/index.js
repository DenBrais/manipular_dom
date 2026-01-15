const card = document.querySelector("#card");
const inputCantidad = document.querySelector("#cantidad");
const btnCrear = document.querySelector("#btnCrear");
const contenedor = document.querySelector("#contenedorTarjetas");

btnCrear.addEventListener("click", () => {
  contenedor.innerHTML = "";

  const cantidad = Number(inputCantidad.value);
  if (!Number.isInteger(cantidad) || cantidad < 1) {
    alert("Ingrese una cantidad válida (>= 1).");
    return;
  }

  for (let i = 1; i <= cantidad; i++) {
    contenedor.appendChild(crearTarjeta(i));
  }
});

function crearTarjeta(numero) {
  const card = document.createElement("div");
  card.className = "card";

  const inner = document.createElement("div");
  inner.className = "card-inner";

  const front = document.createElement("div");
  front.className = "face front";
  front.textContent = "Frente";

  const back = document.createElement("div");
  back.className = "face back";
  back.textContent = `Tarjeta ${numero}`;

  inner.appendChild(front);
  inner.appendChild(back);
  card.appendChild(inner);

  asignarEventos(card);
  return card;
}

function asignarEventos(card) {
  card.addEventListener("mouseover", () => card.classList.add("iluminada"));
  card.addEventListener("mouseout", () => card.classList.remove("iluminada"));

  card.addEventListener("click", () => {
    card.classList.toggle("flip");

    timerId = setTimeout(() => {
      card.classList.remove("flip");
    }, 7000);
  });
}
