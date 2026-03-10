
const input = document.getElementById("validacao")
const resultado = document.getElementById('resultado')
const botao = document.getElementById('botao')

let sorteio

function iniciarJogo(){
criarNumero(1,100)   
botao = addEventListener("click", validarNumero)    
}

//Essa função vai gerar numeros aleatórios inteiros
function criarNumero(min, max){
    sorteio = Math.floor(Math.random()* (max - min + 1)) + min 
}

function validarNumero(){
    let texto = input.value
    if (texto < sorteio){
        resultado.innerText = 'Maior'
    }else if (texto > sorteio){
        resultado.innerText = 'Menor'
    } else if (texto == sorteio){
        resultado.innerText = 'Acertou'
    }
}

iniciarJogo()


