package mz.acme.controle_de_producao;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

public class HomeController {
        @GetMapping("/")
    public String home() {
        return "index";
    }
}
