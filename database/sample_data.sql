-- Dados de Exemplo para o To-Do App de Vendas

USE todo_vendas;

-- Inserir usuários de exemplo
INSERT INTO users (username, password, email) VALUES
('vendedor1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'vendedor1@empresa.com'),
('vendedor2', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'vendedor2@empresa.com'),
('gerente', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'gerente@empresa.com');

-- Inserir tarefas de exemplo
INSERT INTO tasks (user_id, title, description, category_id, priority, due_date, status) VALUES
(1, 'Contatar lead João Silva', 'Entrar em contato com o lead João Silva que demonstrou interesse no produto X', 1, 'Alta', '2024-01-15 10:00:00', 'Pendente'),
(1, 'Follow-up cliente ABC Corp', 'Fazer follow-up da proposta enviada para ABC Corp na semana passada', 2, 'Média', '2024-01-16 14:00:00', 'Pendente'),
(2, 'Reunião com cliente XYZ Ltda', 'Reunião de apresentação do produto para o cliente XYZ Ltda', 3, 'Alta', '2024-01-17 09:00:00', 'Em Andamento'),
(2, 'Preparar proposta para DEF S.A.', 'Elaborar proposta comercial detalhada para o cliente DEF S.A.', 4, 'Alta', '2024-01-18 17:00:00', 'Pendente'),
(3, 'Revisar pipeline de vendas', 'Analisar e revisar o pipeline de vendas do mês', 6, 'Média', '2024-01-19 11:00:00', 'Pendente'),
(1, 'Fechar negócio com GHI Inc', 'Finalizar negociação e fechar contrato com GHI Inc', 5, 'Urgente', '2024-01-20 16:00:00', 'Em Andamento'),
(2, 'Prospectar novos leads', 'Buscar novos leads no LinkedIn e redes sociais', 1, 'Baixa', '2024-01-22 08:00:00', 'Pendente'),
(3, 'Treinamento da equipe', 'Conduzir treinamento sobre novas técnicas de vendas', 6, 'Média', '2024-01-25 13:00:00', 'Pendente');

