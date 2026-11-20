
package mz.acme.controle_de_producao.dto;

public class TrabalhoResponse {

    private Integer trabalhoId;
    private String descricao;
    private String gama;
    private String tipoProduto;
    private Boolean estado;
    private String artesaoId;

    public TrabalhoResponse() {
    }

    public TrabalhoResponse(
            Integer trabalhoId,
            String descricao,
            String gama,
            String tipoProduto,
            Boolean estado,
            String artesaoId) {

        this.trabalhoId = trabalhoId;
        this.descricao = descricao;
        this.gama = gama;
        this.tipoProduto = tipoProduto;
        this.estado = estado;
        this.artesaoId = artesaoId;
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
