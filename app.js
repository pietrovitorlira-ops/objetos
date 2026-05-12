const prompt = require('prompt-sync')()

let hamburgueria = []

function exibirMenu(){
console.log('\n menu da hamburgueria')
console.log('1 - adicinar👍')
console.log('2 - listar🧽')
console.log('3 - alterar🤷‍♀️')
console.log('4 - deletar👀')
console.log('5 - sair😒')
}
//exibirMenu()

//adicionar
function adicionarHamburguer(){
    const nome = prompt('nome do hambúrguer: ')
     const preco = parseFloat(prompt('preço do hambúrguer: '));

     hamburgueria.push( {nome, preco} )
     console.log('hambúrguer adicionado com sucesso')
}

function verHamburgueres(){

    if(hamburgueria.length === 0){
console.log('nenhum hambúrguer encontrado')
return
    }
    console.log('\n=== listas de hambúrgueres ===')
for(let cont = 0;cont < hamburgueria.length; cont ++){
 let hamburguer = hamburgueria[cont]

    console.log(`${cont + 1} nome: ${hamburguer.nome}, preço:R$ ${hamburguer.preco}`)
} 
}
adicionarHamburguer()
adicionarHamburguer()
adicionarHamburguer()
verHamburgueres()