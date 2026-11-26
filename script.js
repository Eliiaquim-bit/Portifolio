const botao = document.getElementById("botao-tema");
const html = document.documentElement;

// Aplica o tema e ajusta o texto do botão
function aplicarTema(tema) {
    html.setAttribute("data-theme", tema);
    botao.textContent = tema === "dark" ? "☀️ Modo claro" : "🌙 Modo escuro";
}

// Lê o tema salvo (o padrão é escuro)
let temaSalvo = "dark";
try {
    temaSalvo = localStorage.getItem("tema") || "dark";
} catch (erro) {}
aplicarTema(temaSalvo);

// Ao clicar, troca o tema e salva a escolha
botao.addEventListener("click", function () {
    const novoTema = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    aplicarTema(novoTema);
    try {
        localStorage.setItem("tema", novoTema);
    } catch (erro) {}
});
