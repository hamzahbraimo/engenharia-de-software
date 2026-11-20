
package mz.acme.controle_de_producao.controller;

import mz.acme.controle_de_producao.entity.Trabalho;
import mz.acme.controle_de_producao.service.TrabalhoService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trabalhos")
@CrossOrigin(origins = "*")
public class TrabalhoController {

    private final TrabalhoService trabalhoService;

    public TrabalhoController(TrabalhoService trabalhoService) {
        this.trabalhoService = trabalhoService;
    }

    // GET - Listar todos os trabalhos
    @GetMapping
    public List<Trabalho> listarTodos() {
        return trabalhoService.listarTodos();
    }

    // GET - Consultar trabalho por ID
    @GetMapping("/{id}")
    public Trabalho buscarPorId(@PathVariable Integer id) {
        return trabalhoService.buscarPorId(id);
    }

    // POST - Criar trabalho
    @PostMapping
    public Trabalho criar(@RequestBody Trabalho trabalho) {
        return trabalhoService.criar(trabalho);
    }

    // PUT - Atualizar trabalho
    @PutMapping("/{id}")
    public Trabalho atualizar(
            @PathVariable Integer id,
            @RequestBody Trabalho trabalho) {

        return trabalhoService.atualizar(id, trabalho);
    }

    // DELETE - Eliminar trabalho
    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        trabalhoService.eliminar(id);
    }

    // PATCH - Alterar estado
    @PatchMapping("/{id}/estado")
    public Trabalho alterarEstado(
            @PathVariable Integer id,
            @RequestBody Boolean estado) {

        return trabalhoService.alterarEstado(id, estado);
    }
}
