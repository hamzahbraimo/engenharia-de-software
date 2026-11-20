package mz.acme.controle_de_producao.repository;

import mz.acme.controle_de_producao.entity.Trabalho;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TrabalhoRepository extends JpaRepository<Trabalho, Integer> {

}