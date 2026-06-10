let jogos = [
    "Minecraft",
    "FIFA 25",
    "GTA V"
]

function fazerLogin() {

    const usuario = document.getElementById("usuario").value.trim()
    const senha = document.getElementById("senha").value.trim()

    const mensagem = document.getElementById("mensagemLogin")

    if (usuario === "" || senha === "") {
        mensagem.innerHTML = "Preencha todos os campos."
        return
    }

    if (usuario === "Joao" && senha === "neymar") {

        mensagem.innerHTML = ""

        document.getElementById("login").style.display = "none"
        document.getElementById("crud").style.display = "block"

        renderizarLista()

    } else {

        mensagem.innerHTML = "Usuário ou senha incorretos."

    }

}

function adicionarFinal() {

    const campo = document.getElementById("novoItem")
    const valor = campo.value.trim()

    const mensagem = document.getElementById("mensagemLista")

    if (valor === "") {
        mensagem.innerHTML = "Digite um jogo."
        return
    }

    jogos.push(valor)

    campo.value = ""
    mensagem.innerHTML = ""

    renderizarLista()

}

function adicionarInicio() {

    const campo = document.getElementById("novoItem")
    const valor = campo.value.trim()

    const mensagem = document.getElementById("mensagemLista")

    if (valor === "") {
        mensagem.innerHTML = "Digite um jogo."
        return
    }

    jogos.unshift(valor)

    campo.value = ""
    mensagem.innerHTML = ""

    renderizarLista()

}

function editarItem(posicao) {

    const novoNome = prompt(
        "Digite o novo nome do jogo:",
        jogos[posicao]
    )

    if (novoNome === null) {
        return
    }

    if (novoNome.trim() === "") {
        return
    }

    jogos[posicao] = novoNome.trim()

    renderizarLista()

}

function removerItem(posicao) {

    jogos.splice(posicao, 1)

    renderizarLista()

}

function renderizarLista() {

    let texto = ""

    for (let i = 0; i < jogos.length; i++) {

        texto +=
            "<div class='item'>" +
            "<strong>" + jogos[i] + "</strong>" +
            "<br><br>" +
            "<button onclick='editarItem(" + i + ")'>Editar</button>" +
            "<button onclick='removerItem(" + i + ")'>Remover</button>" +
            "</div>"

    }

    document.getElementById("listaJogos").innerHTML = texto

    document.getElementById("totalJogos").innerHTML =
        "Total de jogos cadastrados: " + jogos.length

}