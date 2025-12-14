setInterval(() => {
    crearCopo();
}, 300);

function crearCopo() {
    const copo = document.createElement("div");
    copo.classList.add("nieve");
    copo.innerHTML = "❄";

    copo.style.left = Math.random() * window.innerWidth + "px";
    copo.style.animationDuration = Math.random() * 3 + 4 + "s";
    copo.style.fontSize = Math.random() * 10 + 12 + "px";

    document.body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 7000);
}
