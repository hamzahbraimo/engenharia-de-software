USE acme_db;

# TABELA DE USER
CREATE TABLE utilizador(
    user_id VARCHAR(100) PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE KEY,
    credencial_hash VARCHAR(100) NOT NULL
);

# TABELA AUTENTICACAO
CREATE TABLE autenticao(
    id_user VARCHAR(100) NOT NULL,
    tentativas INT NOT NULL,

    FOREIGN KEY fk_user_id (id_user) REFERENCES utilizador(user_id)
);

# TABELA VPN (TBA)



# TABELA ARTESAO
CREATE TABLE artesao(
    artesao_id VARCHAR(100) PRIMARY KEY,
    especialidade VARCHAR(100) NOT NULL,
    estado BIT NOT NULL,

    FOREIGN KEY fk_user_artesao_id (artesao_id) REFERENCES utilizador(user_id) ON DELETE CASCADE
);


# TABELA TRABALHO
CREATE TABLE trabalho(
    trabalho_id INT AUTO_INCREMENT PRIMARY KEY,
    descricao VARCHAR(256),
    gama VARCHAR(100),
    tipo_produto VARCHAR(100),
    estado BIT,
    artesao_id VARCHAR(100),

    FOREIGN KEY fk_artesao_trabalho_id (artesao_id) REFERENCES artesao(artesao_id) ON DELETE SET NULL
);


#  TURNO
CREATE TABLE turno(
    turno_id INT AUTO_INCREMENT PRIMARY KEY,
    turno_data DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fim TIME NOT NULL,
    estado BIT NOT NULL
);


# ETAPA
CREATE Table etapa(
    etapa_id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    tipo VARCHAR(100) NOT NULL,
    ordem VARCHAR(100) NOT NULL,
    estado BIT NOT NULL,
    id_trabalho INT NOT NULL,
    id_turno INT NOT NULL,

    FOREIGN KEY fk_trabalho_etapa (id_trabalho) REFERENCES trabalho(trabalho_id),
    FOREIGN KEY fk_turno_etapa (id_turno) REFERENCES turno(turno_id)
);


# TABELA MATERIAL
CREATE TABLE material(
    material_id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(100) NOT NULL UNIQUE KEY,
    descricao VARCHAR(100),
    unidade INT NOT NULL,
    preco_actual DECIMAL(10, 2) NOT NULL,
    activo BIT NOT NULL,

    CHECK (unidade IN (unidade > 0)),
    CHECK (preco_actual IN(preco_actual >= 0))
);

# TABELA CONSUMO_MATERIAL
CREATE TABLE consumo_material(
    consumo_id INT AUTO_INCREMENT PRIMARY KEY,
    quantidade INT NOT NULL,
    preco_unitario_historico DECIMAL(10, 2) NOT NULL,
    custo_linha  DECIMAL(10, 2) NOT NULL,
    id_material INT NOT NULL,

    FOREIGN KEY fk_consumo_material (id_material) REFERENCES material(material_id)
);

# TABELA CUSTO TRABALHO
CREATE TABLE custo_trabalho(
    custo_id INT PRIMARY KEY,
    custo_materiais DECIMAL(10, 2) NOT NULL,
    custo_indireto DECIMAL(10, 2) NOT NULL,
    custo_total DECIMAL(10, 2) NOT NULL,
    id_trabalho INT NOT NULL,

    FOREIGN KEY trabalho_custo_id (id_trabalho) REFERENCES trabalho(trabalho_id)
);


# TABELA REGISTO DE PRODUCAO
CREATE TABLE registo_producao(
    registo_id INT PRIMARY KEY,
    data_hora_inicio DATETIME,
    data_hora_fim DATETIME,
    validado BIT NOT NULL, 
    id_trabalho INT NOT NULL,

    FOREIGN KEY fk_trabalho_registo_id (id_trabalho) REFERENCES trabalho(trabalho_id)
);

# TABELA RELATORIO
CREATE TABLE relatorio(
    relatorio_id INT PRIMARY KEY,
    periodo VARCHAR(100) NOT NULL,
    gerado_em DATETIME NOT NULL,
    id_registo INT NOT NULL,

    FOREIGN KEY fk_registo_relatorio (id_registo) REFERENCES registo_producao(registo_id)
);