
package mz.acme.controle_de_producao.service;

import mz.acme.controle_de_producao.entity.Trabalho;
import mz.acme.controle_de_producao.dto.TrabalhoRequest;
import mz.acme.controle_de_producao.dto.TrabalhoResponse;
import mz.acme.controle_de_producao.exception.ResourceNotFoundException;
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
    public List<TrabalhoResponse> listarTodos() {
        return trabalhoRepository.findAll()
                .stream()
                .map(this::converterParaResponse)
                .toList();
    }

    // GET - Buscar trabalho por ID
    public TrabalhoResponse buscarPorId(Integer id) {
        Trabalho trabalho = trabalhoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Trabalho não encontrado com ID: " + id));

        return converterParaResponse(trabalho);
    }

    // POST - Criar trabalho
    public TrabalhoResponse criar(TrabalhoRequest request) {
        Trabalho trabalho = new Trabalho();

        trabalho.setDescricao(request.getDescricao());
        trabalho.setGama(request.getGama());
        trabalho.setTipoProduto(request.getTipoProduto());
        trabalho.setEstado(request.getEstado());
        trabalho.setArtesaoId(request.getArtesaoId());

        Trabalho trabalhoSalvo = trabalhoRepository.save(trabalho);

        return converterParaResponse(trabalhoSalvo);
    }

    // PUT - Atualizar trabalho
    public TrabalhoResponse atualizar(Integer id, TrabalhoRequest request) {
        Trabalho existente = trabalhoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Trabalho não encontrado com ID: " + id));

        existente.setDescricao(request.getDescricao());
        existente.setGama(request.getGama());
        existente.setTipoProduto(request.getTipoProduto());
        existente.setEstado(request.getEstado());
        existente.setArtesaoId(request.getArtesaoId());

        Trabalho atualizado = trabalhoRepository.save(existente);

        return converterParaResponse(atualizado);
    }

    // DELETE - Eliminar trabalho
    public void eliminar(Integer id) {
        Trabalho existente = trabalhoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Trabalho não encontrado com ID: " + id));

        trabalhoRepository.delete(existente);
    }

    // PATCH - Alterar estado
    public TrabalhoResponse alterarEstado(Integer id, Boolean estado) {
        Trabalho existente = trabalhoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Trabalho não encontrado com ID: " + id));

        existente.setEstado(estado);

        Trabalho atualizado = trabalhoRepository.save(existente);

        return converterParaResponse(atualizado);
    }

    // Converter Entity para Response DTO
    private TrabalhoResponse converterParaResponse(Trabalho trabalho) {
        return new TrabalhoResponse(
                trabalho.getTrabalhoId(),
                trabalho.getDescricao(),
                trabalho.getGama(),
                trabalho.getTipoProduto(),
                trabalho.getEstado(),
                trabalho.getArtesaoId()
        );
    }
}
