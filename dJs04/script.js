function calcular(){
    let num = document.querySelector('#numero');
    let res = document.querySelector('#resultado');
    
    

    if(num.value.length == 0){
        alert('[ERRO] por favor, digite um numero válido!');
        return;
    } 

    let n = Number(num.value);

    res.innerHTML = `<h2>Calculando a tabuada de ${n}</h2>`;

    let tab = document.createElement('select');
    tab.size = 10;

    for(let i = 1; i <=10; i++){
        let item = document.createElement('option');
        item.text = `${n} X ${i} = ${n*i}`;
        item.value = `tab${i}`;
        tab.appendChild(item);
    }
    res.appendChild(tab);
}