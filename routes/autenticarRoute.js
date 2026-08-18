const express = require("express");
const AutenticarController = require("../controllers/autenticarController");

const router = express.Router();

let controller = new AutenticarController();

router.get("/", controller.rotaRaiz);
router.get("/esqueciSenha", controller.rotaFormulario);
router.post("/esqueciSenha", controller.validarEsqueciSenha);
router.post("/", controller.validarLogin);



module.exports = router;