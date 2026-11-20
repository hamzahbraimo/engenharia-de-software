
package mz.acme.controle_de_producao.service;

import mz.acme.controle_de_producao.entity.Trabalho;
import mz.acme.controle_de_producao.repository.TrabalhoRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrabalhoService {

    private final TrabalhoRepository trabalhoRepository;

    public TrabalhoService(TrabalhoRepository trabalhoRepository) {
        this.trabalhoRepository = trabalhoRepository;
    }

    // GET - Listar todos os trabalhos
    public List<Trabalho> listarTodos() {
        return trabalhoRepository.findAll();
    }

    // GET - Buscar trabalho por ID
    public Trabalho buscarPorId(Integer id) {
        return trabalhoRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Trabalho não encontrado: " + id));
    }

    // POST - Criar trabalho
    public Trabalho criar(Trabalho trabalho) {
        return trabalhoRepository.save(trabalho);
    }

    // PUT - Atualizar trabalho
    public Trabalho atualizar(Integer id, Trabalho trabalho) {

        Trabalho existente = buscarPorId(id);

        existente.setDescricao(trabalho.getDescricao());
        existente.setGama(trabalho.getGama());
        existente.setTipoProduto(trabalho.getTipoProduto());
        existente.setEstado(trabalho.getEstado());
        existente.setArtesaoId(trabalho.getArtesaoId());

        return trabalhoRepository.save(existente);
    }

    // DELETE - Eliminar trabalho
    public void eliminar(Integer id) {
        Trabalho existente = buscarPorId(id);
        trabalhoRepository.delete(existente);
    }

    // PATCH - Alterar estado
    public Trabalho alterarEstado(Integer id, Boolean estado) {

        Trabalho existente = buscarPorId(id);
        existente.setEstado(estado);

        return trabalhoRepository.save(existente);
    }
}
