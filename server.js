const express = require("express");
const router = express.Router;
const autenticarRouter = require("./routes/autenticarRoute");
const expressEjsLayout = require("express-ejs-layouts");
const server = express();

//configurando o EJS
server.set("view engine", "ejs");

//configurando pagina do layout
server.set("layout","./layout.ejs");
server.use(expressEjsLayout);

//configurando desserealização
server.use(express.urlencoded());

//rota para usuario
server.use("/", autenticarRouter);

//inicializar servidor
server.listen(5000,function(){
    console.log("Executando Servidor");
});