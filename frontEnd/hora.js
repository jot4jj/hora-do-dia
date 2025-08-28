document.addEventListener("DOMContentLoaded", () => {

    // Elementos HTML
    const container = document.querySelector(".container")
    const resultado = document.querySelector(".resultado")
    const sdc = document.querySelector(".sdc")

    function atualizarDataHora() {
        const pegar = new Date()
        // pegando Hora
        const hora = pegar.getHours()
        const minutos = pegar.getMinutes()
        const segundos = pegar.getSeconds()
        // pegando Data
        const dia = pegar.getDate()
        const mes = pegar.getMonth() + 1 // por algum motivo retorna 7 (julho), por isso a soma + 1
        const ano = pegar.getFullYear()

        // Verificar horario do dia e suas alterações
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

        // Formatar horario para o padrão 00:00 com padStart
        const horaFormatada = String(hora).padStart(2, "0")
        const minutosFormatados = String(minutos).padStart(2, "0")
        const segundosFormatados = String(segundos).padStart(2, "0") 
        
        // Converter o numero do mês no seu respectivo mês. Ex: 7 -> Julho
        function mesNumero(numero){
            const meses = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
            return meses[--numero]
        }

        // Alterações no documento
        resultado.innerHTML = `${dia} de ${mesNumero(mes)} de ${ano}, ${horaFormatada}:${minutosFormatados}:${segundosFormatados}`
        container.style.color = corDoTexto
        sdc.innerHTML = saudacoes
        document.body.style.background = fundo
    }

    atualizarDataHora()
    // Atualizar a data e hora a cada segundo.
    setInterval(atualizarDataHora, 1000)
})