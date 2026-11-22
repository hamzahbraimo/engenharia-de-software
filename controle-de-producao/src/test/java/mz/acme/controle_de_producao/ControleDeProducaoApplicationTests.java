package mz.acme.controle_de_producao;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
// import static org.mockito.ArgumentMatchers.any;
// import static org.mockito.Mockito.times;
// import static org.mockito.Mockito.verify;
// import static org.mockito.Mockito.when;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import mz.acme.controle_de_producao.entity.Trabalho;
import mz.acme.controle_de_producao.repository.TrabalhoRepository;
import mz.acme.controle_de_producao.service.TrabalhoService;

@SpringBootTest
class ControleDeProducaoApplicationTests {
	 @Autowired
    private TrabalhoRepository trabalhoRepository;

	 @Autowired
    // private TrabalhoService trabalhoService;

	@Test
	void contextLoads() {
	}

	  @Test
    void deveGuardarTrabalhoNaBaseDeDados() {

        Trabalho trabalho = new Trabalho();

        // Preencher os campos obrigatórios da entidade.

        Trabalho guardado = trabalhoRepository.save(trabalho);

        assertNotNull(guardado.getTrabalhoId());

        assertTrue(
            trabalhoRepository
                .findById(guardado.getTrabalhoId())
                .isPresent()
        );
    }

// 	@Test
// void deveGuardarTrabalhoComSucesso() {

//     Trabalho trabalho = new Trabalho();

//     when(trabalhoRepository.save(any(Trabalho.class)))
//             .thenReturn(trabalho);

//     Trabalho resultado = trabalhoService.guardar(trabalho);

//     assertNotNull(resultado);

//     verify(trabalhoRepository, times(1))
//             .save(trabalho);
// }
	


}
