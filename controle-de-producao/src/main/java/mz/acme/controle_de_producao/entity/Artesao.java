
package mz.acme.controle_de_producao.entity;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "artesao")
public class Artesao implements Serializable {

    @Id
    @Column(name = "artesao_id", length = 100)
    private String artesaoId;

    @Column(name = "especialidade", length = 100)
    private String especialidade;

    @Column(name = "estado")
    private Boolean estado;

    public Artesao() {
    }

    public String getArtesaoId() {
        return artesaoId;
    }

    public void setArtesaoId(String artesaoId) {
        this.artesaoId = artesaoId;
    }

    public String getEspecialidade() {
        return especialidade;
    }

    public void setEspecialidade(String especialidade) {
        this.especialidade = especialidade;
    }

    public Boolean getEstado() {
        return estado;
    }

    public void setEstado(Boolean estado) {
        this.estado = estado;
    }
}
