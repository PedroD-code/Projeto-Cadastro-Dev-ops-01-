const UsuarioModel = require("../model/UsuarioModel")

async function listar(req, res) {
    const usuarios = await usuario_model.listar()
    res.json(usuarios)
}

async function listar(req, res) {
    try {

        const usuarios = await UsuarioModel.listar()

        res.json(usuarios)

    } catch (error) {

        console.log(error)

        res.status(500).json({
            erro: error.message
        })
    }
}


async function cadastrar(req,res) {

    try {
        
        const {nome,idade,email} = req.body

        const usuarios = await UsuarioModel.cadastrar(nome,idade,email)

        res.status(201).json({message:"Usuario cadastrado com sucesso!"})

        return usuarios

    } catch (error) {
        console.log(error)
        res.json({message:"Erro ao cadastrar"})
    }   
    
}
   

module.exports = {
    listar,
    cadastrar
}
    
