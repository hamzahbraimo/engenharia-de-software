
package mz.acme.controle_de_producao;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "index";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/producao")
    public String producao() {
        return "producao";
    }

    @GetMapping("/materiais")
    public String materiais() {
        return "materiais";
    }

    @GetMapping("/turnos")
    public String turnos() {
        return "turnos";
    }

    @GetMapping("/custos")
public String custos() {
    return "custos";
}

@GetMapping("/relatorios")
public String relatorios() {
    return "relatorios";
}

@GetMapping("/historico")
public String historico() {
    return "historico";
}
}
