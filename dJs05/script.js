let lista = []
let res = document.querySelector('#result')

function adicionar(){
    let num = document.querySelector('#num')
    
    if(num.value.length == 0||num.value < 1 || num.value>100){
        alert('Digite um numero válido')
        return
    }

    if(lista.includes(Number(num.value))){
        alert('Valor já adicionado')
        alert('Digite um numero não repetido')
        return

    }
    res.innerHTML = ''

    let n = Number(num.value)
    lista.push(n)

    num.focus()
    num.value = ''

    let list = document.querySelector('#lista')
    list.innerHTML += `<option>Valor ${n} adicionado</option>`

    document.querySelector('#resultado-area').style.display = 'block'

    list.size = lista.length
}

function finalizar(){
    res.innerHTML = `<h3>Ao todo, temos: </h3>
        <p>${lista.length} números criados</p>
        <p>${Math.max(...lista)} é o <strong>maior</strong> valor</p>
        <p>${Math.min(...lista)} é o <strong>menor</strong> valor</p>
        <p>${lista.reduce((acc, val) => acc + val, 0)} é a soma de todos os valores</p>
        <p>${lista.reduce((acc, val) => acc + val, 0) / lista.length} é a média de todos os valores</p>
    `
}