//declaração
let login = ["admin@unoeste.com"];
let senha = ["123Unoeste"];


class AutenticarController {
    
    // Rota responsável apenas por exibir a tela de login
    rotaRaiz(req, res) {
        res.render("login");
    }
    
    // Rota responsável apenas por exibir a tela de esqueci a senha
    rotaFormulario(req, res) {
        res.render("esqueciSenha");
        let email = req.body.login;
        res.redirect("/login");
    }
    validarEsqueciSenha(req, res) {
        // Pega o valor digitado no input <input name="email"> do seu form
        let emailDigitado = req.body.email; 

        // Como o EJS que montamos antes já faz a checagem (email === 'admin@unoeste.com'), 
        // nós só precisamos devolver para a tela o e-mail que o usuário digitou.
        res.render("esqueciSenha", { email: emailDigitado });
    }
    validarLogin(req, res) {
        // Pega o valor digitado nos inputs do seu form
        let emailDigitado = req.body.email; 
        let senhaDigitada = req.body.senha;

        // Renderiza o arquivo "login.ejs" enviando as duas variáveis de uma só vez
        res.render("login", { 
            email: emailDigitado, 
            senha: senhaDigitada 
        });
    }
}

//para exportar a classe
module.exports = AutenticarController;