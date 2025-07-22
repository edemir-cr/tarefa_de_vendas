-- Esquema do Banco de Dados para o To-Do App de Vendas

CREATE DATABASE IF NOT EXISTS todo_vendas;
USE todo_vendas;

-- Tabela de Usuários (opcional, para autenticação e atribuição de tarefas)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Categorias de Tarefas
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- Inserir categorias padrão
INSERT IGNORE INTO categories (name) VALUES
('Lead'),
('Follow-up'),
('Reunião'),
('Proposta'),
('Fechamento'),
('Outros');

-- Tabela de Tarefas
CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT, -- Chave estrangeira para a tabela de usuários (se houver)
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category_id INT, -- Chave estrangeira para a tabela de categorias
    priority ENUM('Baixa', 'Média', 'Alta', 'Urgente') DEFAULT 'Média',
    due_date DATETIME,
    status ENUM('Pendente', 'Em Andamento', 'Concluída', 'Cancelada') DEFAULT 'Pendente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);


