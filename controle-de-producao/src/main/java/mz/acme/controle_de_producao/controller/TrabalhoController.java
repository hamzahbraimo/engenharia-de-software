
package mz.acme.controle_de_producao.controller;

import mz.acme.controle_de_producao.dto.TrabalhoRequest;
import mz.acme.controle_de_producao.dto.TrabalhoResponse;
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
    public List<TrabalhoResponse> listarTodos() {
        return trabalhoService.listarTodos();
    }

    // GET - Consultar trabalho por ID
    @GetMapping("/{id}")
    public TrabalhoResponse buscarPorId(@PathVariable Integer id) {
        return trabalhoService.buscarPorId(id);
    }

    // POST - Criar trabalho
    @PostMapping
    public TrabalhoResponse criar(@RequestBody TrabalhoRequest request) {
        return trabalhoService.criar(request);
    }

    // PUT - Atualizar trabalho
    @PutMapping("/{id}")
    public TrabalhoResponse atualizar(
            @PathVariable Integer id,
            @RequestBody TrabalhoRequest request) {

        return trabalhoService.atualizar(id, request);
    }

    // DELETE - Eliminar trabalho
    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        trabalhoService.eliminar(id);
    }

    // PATCH - Alterar estado
    @PatchMapping("/{id}/estado")
    public TrabalhoResponse alterarEstado(
            @PathVariable Integer id,
            @RequestBody Boolean estado) {

        return trabalhoService.alterarEstado(id, estado);
    }
}
