const express = require("express")
const router = express.Router()

const app = express()
const porta = 3333  

//definição da função
function mostraMulher(request, response){
    response.json({
        nome:'Eduarda', 
        imagem: 'https://github.com/euprogramo' ,
        minibio:'estou aprendendo a criar uma api'  

    })
}

function mostraPorta(){
    console.log('Servidor criado e rodando na porta', porta)
}
//definição da rota
app.use(router.get('/mulher',mostraMulher))
app.listen(porta,mostraPorta)
 