const express = require("express")

const router = express.Router()

const usuario_Controller = require("../controller/usuario_Controller")

router.get("/usuarios",usuario_Controller.listar)
router.post("/usuarios",usuario_Controller.cadastrar)

module.exports = router