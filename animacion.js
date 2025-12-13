setInterval(() => {
    crearNieve();
}, 300);

function crearNieve() {
    const copo = document.createElement("div");
    copo.classList.add("nieve");

    copo.style.left = Math.random() * window.innerWidth + "px";

    const tamaño = Math.random() * 6 + 4;
    copo.style.width = tamaño + "px";
    copo.style.height = tamaño + "px";

    document.body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 5000);
}
