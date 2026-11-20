
package mz.acme.controle_de_producao.entity;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "trabalho")
public class Trabalho implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "trabalho_id")
    private Integer trabalhoId;

    @Column(name = "descricao", length = 256)
    private String descricao;

    @Column(name = "gama", length = 100)
    private String gama;

    @Column(name = "tipo_produto", length = 100)
    private String tipoProduto;

    @Column(name = "estado")
    private Boolean estado;

    @Column(name = "artesao_id", length = 100)
    private String artesaoId;

    public Trabalho() {
    }

    public Integer getTrabalhoId() {
        return trabalhoId;
    }

    public void setTrabalhoId(Integer trabalhoId) {
        this.trabalhoId = trabalhoId;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public String getGama() {
        return gama;
    }

    public void setGama(String gama) {
        this.gama = gama;
    }

    public String getTipoProduto() {
        return tipoProduto;
    }

    public void setTipoProduto(String tipoProduto) {
        this.tipoProduto = tipoProduto;
    }

    public Boolean getEstado() {
        return estado;
    }

    public void setEstado(Boolean estado) {
        this.estado = estado;
    }

    public String getArtesaoId() {
        return artesaoId;
    }

    public void setArtesaoId(String artesaoId) {
        this.artesaoId = artesaoId;
    }
}
