const conexao = require("../config/database")

async function cadastrar(nome, idade, email) {

    const db = await conexao

    const usuario = await db.query(
        "INSERT INTO usuarios(nome, idade, email) VALUES (?,?,?)",
        [nome, idade, email]
    ) 

    return usuario
}

async function listar() {

    const db = await conexao

    const usuario = await db.query(
        "SELECT * FROM usuarios"
    )

    return usuario
}

module.exports = {
    cadastrar,
    listar
}