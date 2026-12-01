-- 6 - questao6.sql
-- crie um banco chamado oficinas
-- selecione com USE
-- crie uma tabela oficina com:
-- id inteiro chave primária
-- nome com 80 caracteres
-- turno com 20 caracteres
-- inscritos inteiro
-- Insira duas oficinas (Robótica e Python)
-- Faça uma consulta para mostrar tudo
-- E outra consulta com inscitos do maior para o menor

CREATE DATABASE oficinas;
USE oficinas;

CREATE TABLE oficina (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(80),
    turno VARCHAR(20),
    inscritos INT
);

INSERT INTO oficina (nome, turno, inscritos) VALUES
('Oficina de Python', 'Manhã', 25),
('Oficina de Robótica', 'Tarde', 30);

SELECT * FROM oficina;

SELECT * FROM oficina ORDER BY inscritos DESC;
