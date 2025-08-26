// vamos montar o lanche

let lanche = Number(prompt('Escolha qual lanche:\n1 - Churrasco \n2 - Carne Seca'))

//partes do lanche
let pao
let proteina
let queijo
let legumes
let molhos
let meuLanche  
let preco

//testando qual o lanche
if(lanche ===1){
   preco = ('R$42.30') 
   pao = Number(prompt('Escolha o pão:\n1 - Tradicional \n2 - Parmesão \n3 - Baguete'))

   switch (pao) {
    case 1:
        meuLanche ='\n-Pão tradicional'
        break;
    case 2:
        meuLanche ='\n-Pão parmesão'
        break;
    case 3:
        meuLanche ='\n-Pão Baguete'

        break;
   
    default:
        alert('Código do pão inválido')
        break;
   }
   proteina = Number(prompt('Escolha a proteína:\n1 - Alcatra \n2 - Picanha \n3 - Cupim'))

   switch (proteina) {
    case 1:
        meuLanche +='\n-Carne alcatra'
        break;
    case 2:
        meuLanche +='\n-Carne picanha'
        break;
    case 3:
        meuLanche +='\n-Carne cupim'
        break;
   
    default:
        alert('Código da proteína inválido')
        break;
   }
   queijo = Number(prompt('Escolha o queijo:\n1 - Prato \n2 - Cheddar \n3 - Gorgonzola'))

   switch (queijo) {
    case 1:
        meuLanche +='\n-Queijo prato'
        break;
    case 2:
        meuLanche +='\n-Queijo cheddar'
        break;
    case 3:
        meuLanche +='\n-Queijo gorgonzola'
        break;
   
    default:
        alert('Código do queijo inválido')
        break;
   }
   legumes = Number(prompt('Escolha o legume:\n1 - Tomate \n2 - Picles \n3 - Cebola'))

   switch (legumes) {
    case 1:
        meuLanche +='\n-Legume tomate'
        break;
    case 2:
        meuLanche +='\n-Legume picles'
        break;
    case 3:
        meuLanche +='\n-Legume cebola'
        break;
   
    default:
        alert('Código da legumes inválido')
        break;
   }
   molhos = Number(prompt('Escolha o molho:\n1 - Tomate \n2 - Barbecue \n3 - branco'))

   switch (molhos) {
    case 1:
        meuLanche +='\n-Molho tomate'
        break;
    case 2:
        meuLanche +='\n-Molho barbecue'
        break;
    case 3:
        meuLanche +='\n-Molho branco'
        break;
   
    default:
        alert('Código do molho inválido')
        break;
   }
}else if(lanche ===2){
    preco = ('R$39.55')
    pao = Number(prompt('Escolha o pão:\n1 - Tradicional \n2 - Parmesão \n3 - Baguete'))

   switch (pao) {
    case 1:
        meuLanche ='\n-Pão tradicional'
        break;
    case 2:
        meuLanche ='\n-Pão parmesão'
        break;
    case 3:
        meuLanche ='\n-Pão Baguete'

        break;
   
    default:
        alert('Código do pão inválido')
        break;
   }
   proteina = Number(prompt('Escolha a proteína:\n1 - Felino \n2 - Coxão duro \n3 - Moida'))

   switch (proteina) {
    case 1:
        meuLanche +='\n-Carne felino'
        break;
    case 2:
        meuLanche +='\n-Carne coxão duro'
        break;
    case 3:
        meuLanche +='\n-Carne moida'
        break;
   
    default:
        alert('Código da proteína inválido')
        break;
   }
   queijo = Number(prompt('Escolha o queijo:\n1 - Prato \n2 - Cheddar \n3 - Gorgonzola'))

   switch (queijo) {
    case 1:
        meuLanche +='\n-Queijo prato'
        break;
    case 2:
        meuLanche +='\n-Queijo cheddar'
        break;
    case 3:
        meuLanche +='\n-Queijo gorgonzola'
        break;
   
    default:
        alert('Código do queijo inválido')
        break;
   }
   legumes = Number(prompt('Escolha o legume:\n1 - Tomate \n2 - Picles \n3 - Cebola'))

   switch (legumes) {
    case 1:
        meuLanche +='\n-Legume tomate'
        break;
    case 2:
        meuLanche +='\n-Legume picles'
        break;
    case 3:
        meuLanche +='\n-Legume cebola'
        break;
   
    default:
        alert('Código da legumes inválido')
        break;
   }
   molhos = Number(prompt('Escolha o molho:\n1 - Tomate \n2 - Barbecue \n3 - branco'))

   switch (molhos) {
    case 1:
        meuLanche +='\n-Molho tomate'
        break;
    case 2:
        meuLanche +='\n-Molho barbecue'
        break;
    case 3:
        meuLanche +='\n-Molho branco'
        break;
   
    default:
        alert('Código do molho inválido')
        break;
   }
}

alert('Seu lanche: ' + meuLanche + '\n-'+ preco)