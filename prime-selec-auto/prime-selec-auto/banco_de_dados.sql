-- Prime Selec Auto - banco de dados (MySQL 8)
CREATE DATABASE IF NOT EXISTS prime_selec_auto CHARACTER SET utf8mb4;
USE prime_selec_auto;

-- Carros em estoque (cada linha é um veículo)
CREATE TABLE carros_estoque (
  id      INT AUTO_INCREMENT PRIMARY KEY,
  marca   VARCHAR(40) NOT NULL,
  modelo  VARCHAR(60) NOT NULL,
  UNIQUE (id, modelo)
);

-- Contratos de venda
CREATE TABLE contratos_venda (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  cpf_cliente      CHAR(11) NOT NULL,          -- 11 números, sem pontos ou traço
  carro_id         INT NOT NULL UNIQUE,        -- o mesmo veículo só é vendido uma vez
  modelo_carro     VARCHAR(60) NOT NULL,
  forma_pagamento  VARCHAR(20) NOT NULL,
  CHECK (CHAR_LENGTH(cpf_cliente) = 11),
  CHECK (forma_pagamento IN ('PIX', 'DINHEIRO', 'CARTAO', 'FINANCIAMENTO', 'CONSORCIO')),
  -- garante que o ID e o modelo correspondem ao mesmo carro
  FOREIGN KEY (carro_id, modelo_carro) REFERENCES carros_estoque (id, modelo)
);

-- Carros ainda disponíveis (sem contrato de venda)
CREATE VIEW estoque_disponivel AS
SELECT c.id, c.marca, c.modelo
FROM carros_estoque c
LEFT JOIN contratos_venda v ON v.carro_id = c.id
WHERE v.id IS NULL;

-- Um veículo de cada modelo das fotos (ajuste conforme o estoque real)
INSERT INTO carros_estoque (marca, modelo) VALUES
  ('Fiat', 'Argo'),
  ('Fiat', 'Mobi'),
  ('Hyundai', 'HB20'),
  ('Volkswagen', 'Polo'),
  ('BYD', 'Dolphin Mini'),
  ('Fiat', 'Cronos'),
  ('Honda', 'City'),
  ('Toyota', 'Corolla'),
  ('Chevrolet', 'Onix Plus'),
  ('Volkswagen', 'Virtus'),
  ('Caoa Chery', 'Tiggo 5X'),
  ('Chevrolet', 'Tracker'),
  ('Fiat', 'Fastback'),
  ('Fiat', 'Pulse'),
  ('Honda', 'HR-V'),
  ('Honda', 'WR-V'),
  ('Hyundai', 'Creta'),
  ('Jeep', 'Commander'),
  ('Jeep', 'Compass'),
  ('Jeep', 'Renegade'),
  ('Nissan', 'Kicks'),
  ('Volkswagen', 'Nivus'),
  ('Volkswagen', 'T-Cross'),
  ('Chevrolet', 'S10'),
  ('Fiat', 'Strada'),
  ('Fiat', 'Toro'),
  ('Ford', 'Ranger'),
  ('Ram', 'Rampage'),
  ('Toyota', 'Hilux'),
  ('Chevrolet', 'Spin');

-- Exemplo de venda (troque pelo CPF real e remova os "--"):
-- INSERT INTO contratos_venda (cpf_cliente, carro_id, modelo_carro, forma_pagamento)
-- VALUES ('CPF_11_DIGITOS', 1, 'Argo', 'PIX');

SELECT * FROM estoque_disponivel;
