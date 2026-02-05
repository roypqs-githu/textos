const container = document.getElementById("buttons");
const addBtn = document.getElementById("addBtn");

let textos = JSON.parse(localStorage.getItem("textos")) || [];

function render() {
  container.innerHTML = "";
  textos.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.className = "copy";
    btn.innerText = item.title;
    btn.onclick = () => {
      navigator.clipboard.writeText(item.text);
      alert("Texto copiado");
    };

    const del = document.createElement("button");
    del.innerText = "🗑 Eliminar";
    del.onclick = () => {
      textos.splice(index, 1);
      save();
      render();
    };

    container.appendChild(btn);
    container.appendChild(del);
  });
}

function save() {
  localStorage.setItem("textos", JSON.stringify(textos));
}

addBtn.onclick = () => {
  const title = prompt("Nombre del botón");
  if (!title) return;

  const text = prompt("Texto a copiar");
  if (!text) return;

  textos.push({ title, text });
  save();
  render();
};

render();