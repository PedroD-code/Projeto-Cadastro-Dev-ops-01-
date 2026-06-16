//objetivo: criar API de usuarios
require("dotenv").config();

const express = require("express")
const routes = require("./routes/UsuarioRoutes")

const app = express() //faz com o que dentro do app, seja possivel usar tudo do 'express"
app.use(express.json())//define que o formato json pode ser usado

app.use(routes)
/*
1 - tipo de rota / método HTTP
2 - Endereço
*/

app.listen(3000,()=>{
    console.log("Servidor Rodando...")
})//Define qual porta está rodando, junto a mensagem de confirmação de funcioonamento





