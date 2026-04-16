const express = require("express")
const router = express.Router()

const app = express()
const porta = 3333  

const mulheres = [

    {
        nome:'Eduarda',
        imagem:'without image',
        minibio:'aprendendo a desenvyolver uma api',
    }, 
    {
        nome:'Eduarda1',
        imagem:'without  yimage',
        minibio:'aprendendo a deysenvolver uma api',
    }, 
    {
        nome:'Eduarda2',
        imagem:'without yimage',
        minibio:'aprendendo a ydesenvolver uma api',
    }
]

function mostraMulheres(request,response){
    response.json(mulheres)
}

function mostraPorta(){
    console.log('Servidor criado e rodando na porta', porta)
}
app.use(router.get('/mulheres',mostraMulheres))
app.listen(porta,mostraPorta)