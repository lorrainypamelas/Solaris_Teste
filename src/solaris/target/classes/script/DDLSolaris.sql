-- Criação do banco de dados e seleção
CREATE DATABASE IF NOT EXISTS solaris;
USE solaris;


CREATE TABLE `Estado` (
  `id_ibge` int PRIMARY KEY,
  `sigla` char(2) UNIQUE NOT NULL,
  `nome` varchar(60) NOT NULL,
  `regiao` varchar(15) NOT NULL
);

CREATE TABLE `TipoAparelho` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `nome` varchar(80) UNIQUE NOT NULL,
  `slug` varchar(80)
);

CREATE TABLE `Usuario` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `nome` varchar(120),
  `email` varchar(160) UNIQUE NOT NULL,
  `senha_hash` varchar(1000) NOT NULL,
  `perfil` varchar(20) NOT NULL DEFAULT 'USUARIO',
  `estado_id` int,
  `criado_em` datetime DEFAULT (CURRENT_TIMESTAMP),
  `atualizado_em` datetime
);

CREATE TABLE `Residencia` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `usuario_id` int NOT NULL,
  `nome` varchar(120),
  `tipo` varchar(20),
  `endereco` varchar(255),
  `cidade` varchar(120),
  `estado_id` int,
  `tarifa_kwh` decimal(10,4) NOT NULL,
  `criado_em` datetime DEFAULT (CURRENT_TIMESTAMP),
  `atualizado_em` datetime
);

CREATE TABLE `AparelhoPadrao` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `tipo_aparelho_id` int NOT NULL,
  `nome` varchar(120) UNIQUE NOT NULL,
  `potencia_media_w` int,
  `horas_medias_dia` decimal(5,2),
  `dias_medios_mes` int,
  `quantidade_padrao` int DEFAULT 1
);

CREATE TABLE `Aparelho` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `residencia_id` int NOT NULL,
  `tipo_aparelho_id` int NOT NULL,
  `aparelho_padrao_id` int,
  `origem` varchar(15) NOT NULL DEFAULT 'PERSONALIZADO',
  `nome` varchar(120),
  `potencia_w` int NOT NULL,
  `horas_por_dia` decimal(5,2) NOT NULL,
  `dias_por_mes` int NOT NULL,
  `quantidade` int NOT NULL DEFAULT 1,
  `criado_em` datetime DEFAULT (CURRENT_TIMESTAMP),
  `atualizado_em` datetime
);

CREATE TABLE `Calculo` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `residencia_id` int NOT NULL,
  `referencia_mes` date,
  `consumo_total_kwh` decimal(12,4),
  `custo_total` decimal(12,2),
  `gerado_em` datetime DEFAULT (CURRENT_TIMESTAMP)
);

CREATE TABLE `Dica` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `tipo_aparelho_id` int NOT NULL,
  `titulo` varchar(160) NOT NULL,
  `conteudo` text NOT NULL,
  `ativo` bool DEFAULT true,
  `criado_em` datetime DEFAULT (CURRENT_TIMESTAMP),
  `atualizado_em` datetime
);

CREATE TABLE `DicaFavorita` (
  `usuario_id` int,
  `dica_id` int,
  `favoritado_em` datetime DEFAULT (CURRENT_TIMESTAMP)
);


CREATE TABLE `RelacaoAparelhoResidencia` (
  `residencia_id` int,
  `aparelho_id` int
);

CREATE UNIQUE INDEX `DicaFavorita_index_0` ON `DicaFavorita` (`usuario_id`, `dica_id`);

CREATE UNIQUE INDEX `RelacaoAparelhoResidencia_index_2` ON `RelacaoAparelhoResidencia` (`residencia_id`, `aparelho_id`);

ALTER TABLE `Estado` COMMENT = 'Tabela de referência de UFs do Brasil com região.';

ALTER TABLE `TipoAparelho` COMMENT = 'Categoria/tipo para agrupamento e dicas.';

ALTER TABLE `Residencia` COMMENT = 'Residência com endereço/cidade/UF e tarifa própria.';

ALTER TABLE `AparelhoPadrao` COMMENT = 'Banco de aparelhos padrão para facilitar cadastro.';

ALTER TABLE `Aparelho` COMMENT = 'Aparelhos reais da residência; vinculados a um tipo.';

ALTER TABLE `Calculo` COMMENT = 'Histórico de cálculos por residência (opcional).';

ALTER TABLE `Dica` COMMENT = 'Dicas associadas ao tipo de aparelho (ex.: chuveiro, iluminação).';

ALTER TABLE `DicaFavorita` COMMENT = 'Favoritos de dicas por usuário (RF15).';

ALTER TABLE `Usuario` ADD FOREIGN KEY (`estado_id`) REFERENCES `Estado` (`id_ibge`);

ALTER TABLE `Residencia` ADD FOREIGN KEY (`usuario_id`) REFERENCES `Usuario` (`id`);

ALTER TABLE `Residencia` ADD FOREIGN KEY (`estado_id`) REFERENCES `Estado` (`id_ibge`);

ALTER TABLE `AparelhoPadrao` ADD FOREIGN KEY (`tipo_aparelho_id`) REFERENCES `TipoAparelho` (`id`);

ALTER TABLE `Aparelho` ADD FOREIGN KEY (`residencia_id`) REFERENCES `Residencia` (`id`);

ALTER TABLE `Aparelho` ADD FOREIGN KEY (`tipo_aparelho_id`) REFERENCES `TipoAparelho` (`id`);

ALTER TABLE `Aparelho` ADD FOREIGN KEY (`aparelho_padrao_id`) REFERENCES `AparelhoPadrao` (`id`);

ALTER TABLE `Calculo` ADD FOREIGN KEY (`residencia_id`) REFERENCES `Residencia` (`id`);

ALTER TABLE `Dica` ADD FOREIGN KEY (`tipo_aparelho_id`) REFERENCES `TipoAparelho` (`id`);

ALTER TABLE `DicaFavorita` ADD FOREIGN KEY (`usuario_id`) REFERENCES `Usuario` (`id`);

ALTER TABLE `DicaFavorita` ADD FOREIGN KEY (`dica_id`) REFERENCES `Dica` (`id`);

ALTER TABLE `RelacaoAparelhoResidencia` ADD FOREIGN KEY (`residencia_id`) REFERENCES `Residencia` (`id`);

ALTER TABLE `RelacaoAparelhoResidencia` ADD FOREIGN KEY (`aparelho_id`) REFERENCES `Aparelho` (`id`);
