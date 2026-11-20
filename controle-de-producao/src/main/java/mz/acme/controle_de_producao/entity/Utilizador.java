
package mz.acme.controle_de_producao.entity;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "utilizador")
public class Utilizador implements Serializable {

    @Id
    @Column(name = "user_id", length = 100)
    private String userId;

    @Column(name = "username", nullable = false, length = 100)
    private String username;

    @Column(name = "credencial_hash", nullable = false, length = 100)
    private String credencialHash;

    public Utilizador() {
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getCredencialHash() {
        return credencialHash;
    }

    public void setCredencialHash(String credencialHash) {
        this.credencialHash = credencialHash;
    }
}
