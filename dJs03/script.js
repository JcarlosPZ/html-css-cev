function contar(){
    let inicio = document.getElementById('inicio');
    let fim = document.getElementById('fim');
    let passo = document.querySelector('#passo');
    let res = document.querySelector('#result');

    res.innerHTML = 'Contando: <br>';

    if(inicio.value.length == 0 || fim.value.length==0||passo.value.length==0||Number(passo.value) <=0){
        alert ('[ERRO] Dados inválidos! Verifique os campos e preencha corretamente.')
    }else{
        if(Number(fim.value) < Number(inicio.value)){
            for(let i = Number(inicio.value); i >= Number(fim.value); i -= Number(passo.value)){
            res.innerHTML += `\u{1F449} ${i} `;
            }
            res.innerHTML += `\u{1F3C1}`;
        }else{
            for(let i = Number(inicio.value); i <= Number(fim.value); i += Number(passo.value)){
                res.innerHTML += `\u{1F449} ${i} `;
            }
            res.innerHTML += `\u{1F3C1}`;
        }

    }

}