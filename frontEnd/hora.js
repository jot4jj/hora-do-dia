document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".container")
    const resultado = document.querySelector(".resultado")
    const sdc = document.querySelector(".sdc")

    function atualizarHora() {
        const hora = new Date().getHours()
        const minutos = new Date().getMinutes()
        const segundos = new Date().getSeconds()

        if (hora >= 5 && hora < 12){
            saudacoes = 'Bom Dia.'
            fundo = '#0a7886ff'
            corDoTexto = 'white'

        } else if (hora >= 12 && hora < 18){
            saudacoes = 'Boa Tarde.'
            fundo = '#b99418ff'
            corDoTexto = 'white'

        } else if (hora >= 18 || hora < 5){
            saudacoes = 'Boa Noite.'
            fundo = '#051D3A'
            corDoTexto = 'white'
        }

        const horaFormatada = String(hora).padStart(2, "0")
        const minutosFormatados = String(minutos).padStart(2, "0")
        const segundosFormatados = String(segundos).padStart(2, "0")

        resultado.innerHTML = `${horaFormatada}:${minutosFormatados}:${segundosFormatados}`
        container.style.color = corDoTexto
        sdc.innerHTML = saudacoes
        document.body.style.background = fundo
    }

    atualizarHora()
    setInterval(atualizarHora, 1000)
})