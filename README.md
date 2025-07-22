# 📊 SalesTask - Sistema de Gestão de Tarefas para Vendas

<div align="center">

![SalesTask Logo](https://img.shields.io/badge/SalesTask-v1.0.0-blue?style=for-the-badge&logo=chart-line)

**Um sistema moderno e intuitivo para gerenciar tarefas de equipes de vendas**

[![PHP](https://img.shields.io/badge/PHP-7.4+-777BB4?style=flat-square&logo=php&logoColor=white)](https://php.net)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://mysql.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Modern-1572B6?style=flat-square&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)

</div>

---

## 🎯 Sobre o Projeto

O **SalesTask** é uma aplicação web completa desenvolvida especificamente para equipes de vendas que precisam organizar e acompanhar suas tarefas diárias. Com uma interface moderna e intuitiva, o sistema oferece todas as funcionalidades necessárias para aumentar a produtividade e melhorar os resultados de vendas.

### ✨ Características Principais

- 🎨 **Interface Moderna**: Design responsivo e profissional com foco na experiência do usuário
- 📱 **Totalmente Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- ⚡ **Performance Otimizada**: Carregamento rápido e interações fluidas
- 🔒 **Seguro**: Proteção contra SQL Injection e XSS
- 🌐 **API RESTful**: Backend bem estruturado com endpoints organizados
- 📊 **Dashboard Analítico**: Visão geral das tarefas com estatísticas em tempo real

---

## 🚀 Funcionalidades

### 📋 Gestão de Tarefas
- ✅ Criar, editar e excluir tarefas
- 🏷️ Categorização por tipo de atividade (Lead, Follow-up, Reunião, Proposta, Fechamento)
- 🎯 Níveis de prioridade (Baixa, Média, Alta, Urgente)
- 📅 Controle de prazos com alertas visuais
- 👤 Atribuição de responsáveis

### 📊 Dashboard e Relatórios
- 📈 Estatísticas em tempo real
- 🔍 Filtros avançados por categoria, status e prioridade
- 📱 Cards informativos com contadores dinâmicos
- 🎨 Indicadores visuais de status e prioridade

### 🎛️ Interface e Usabilidade
- 🌙 Design moderno com cores corporativas
- 📱 Layout responsivo para todos os dispositivos
- ⚡ Interações suaves com animações CSS
- 🔔 Notificações toast para feedback do usuário
- 🎯 Modal intuitivo para criação/edição de tarefas

---



## 🛠️ Tecnologias Utilizadas

### Backend
- **PHP 7.4+**: Linguagem principal do servidor
- **MySQL 8.0+**: Banco de dados relacional
- **PDO**: Interface de acesso ao banco de dados
- **API RESTful**: Arquitetura de comunicação

### Frontend
- **HTML5**: Estrutura semântica moderna
- **CSS3**: Estilos avançados com variáveis CSS e Flexbox/Grid
- **JavaScript ES6+**: Interatividade e comunicação com API
- **Font Awesome**: Ícones profissionais
- **Google Fonts**: Tipografia moderna (Inter)

### Recursos Adicionais
- **Responsive Design**: Layout adaptável para todos os dispositivos
- **CORS**: Configuração para comunicação cross-origin
- **Validação**: Tanto no frontend quanto no backend
- **Segurança**: Proteção contra ataques comuns

---

## 📦 Estrutura do Projeto

```
todo_app_vendas/
├── 📁 backend/
│   ├── 🔧 config.php          # Configurações do sistema
│   └── 🌐 api.php             # Endpoints da API REST
├── 📁 database/
│   ├── 🗄️ schema.sql          # Estrutura do banco de dados
│   └── 📊 sample_data.sql     # Dados de exemplo
├── 📁 frontend/
│   ├── 🏠 index.html          # Página principal
│   ├── 🎨 styles.css          # Estilos CSS
│   └── ⚡ script.js           # JavaScript interativo
└── 📖 README.md               # Documentação
```

---

## ⚙️ Instalação e Configuração

### 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Servidor Web** (Apache/Nginx)
- **PHP 7.4 ou superior**
- **MySQL 8.0 ou superior**
- **Navegador moderno** (Chrome, Firefox, Safari, Edge)

### 🔧 Passo a Passo

#### 1️⃣ Configuração do Banco de Dados

```sql
-- 1. Criar o banco de dados
CREATE DATABASE todo_vendas;

-- 2. Executar o script de estrutura
mysql -u root -p todo_vendas < database/schema.sql

-- 3. (Opcional) Inserir dados de exemplo
mysql -u root -p todo_vendas < database/sample_data.sql
```

#### 2️⃣ Configuração do Backend

1. **Edite o arquivo `backend/config.php`** com suas credenciais:

```php
// Configurações do Banco de Dados
define('DB_HOST', 'localhost');     // Seu host MySQL
define('DB_NAME', 'todo_vendas');   // Nome do banco
define('DB_USER', 'seu_usuario');   // Usuário MySQL
define('DB_PASS', 'sua_senha');     // Senha MySQL
```

2. **Configure as permissões** (se necessário):

```bash
chmod 755 backend/
chmod 644 backend/*.php
```

#### 3️⃣ Configuração do Servidor Web

**Para Apache (.htaccess):**
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^api/(.*)$ backend/api.php [QSA,L]
```

**Para Nginx:**
```nginx
location /api/ {
    try_files $uri $uri/ /backend/api.php?$query_string;
}
```

#### 4️⃣ Teste da Instalação

1. Acesse `http://seu-dominio/frontend/index.html`
2. Verifique se o dashboard carrega corretamente
3. Teste a criação de uma nova tarefa
4. Confirme se os filtros funcionam

---


## 📚 Guia de Uso

### 🏠 Dashboard Principal

Ao acessar o sistema, você verá:

- **📊 Cards de Estatísticas**: Visão geral das tarefas por status
- **🎯 Botão "Nova Tarefa"**: Para criar rapidamente uma nova tarefa
- **🔍 Filtros**: Para encontrar tarefas específicas
- **📋 Lista de Tarefas**: Todas as tarefas organizadas e categorizadas

### ➕ Criando uma Nova Tarefa

1. Clique no botão **"Nova Tarefa"**
2. Preencha os campos obrigatórios:
   - **Título**: Nome descritivo da tarefa
   - **Descrição**: Detalhes adicionais (opcional)
   - **Categoria**: Tipo de atividade de vendas
   - **Prioridade**: Nível de urgência
   - **Data de Vencimento**: Prazo para conclusão
   - **Status**: Estado atual da tarefa
3. Clique em **"Criar Tarefa"**

### ✏️ Editando Tarefas

1. Localize a tarefa na lista
2. Clique no ícone de **edição** (✏️)
3. Modifique os campos necessários
4. Clique em **"Salvar Alterações"**

### 🗑️ Excluindo Tarefas

1. Localize a tarefa na lista
2. Clique no ícone de **exclusão** (🗑️)
3. Confirme a ação na caixa de diálogo

### 🔍 Usando Filtros

Os filtros permitem encontrar tarefas específicas:

- **Por Categoria**: Lead, Follow-up, Reunião, Proposta, Fechamento
- **Por Status**: Pendente, Em Andamento, Concluída, Cancelada
- **Por Prioridade**: Baixa, Média, Alta, Urgente

Para limpar todos os filtros, clique em **"Limpar Filtros"**.

### 📱 Uso em Dispositivos Móveis

O sistema é totalmente responsivo:

- **Touch-friendly**: Botões e elementos otimizados para toque
- **Layout adaptável**: Interface se ajusta automaticamente
- **Performance**: Carregamento rápido em conexões móveis

---

## 🎨 Personalização

### 🎨 Cores e Temas

As cores podem ser personalizadas editando as variáveis CSS em `frontend/styles.css`:

```css
:root {
    --primary-color: #2563eb;      /* Cor principal */
    --secondary-color: #64748b;    /* Cor secundária */
    --accent-color: #f59e0b;       /* Cor de destaque */
    --success-color: #10b981;      /* Cor de sucesso */
    --warning-color: #f59e0b;      /* Cor de aviso */
    --error-color: #ef4444;        /* Cor de erro */
}
```

### 📝 Categorias Personalizadas

Para adicionar novas categorias:

1. Acesse o banco de dados
2. Execute: `INSERT INTO categories (name) VALUES ('Nova Categoria');`
3. Atualize a página para ver a nova categoria

### 🔧 Configurações Avançadas

**Timezone**: Altere em `backend/config.php`:
```php
date_default_timezone_set('America/Sao_Paulo');
```

**Limite de Tarefas**: Modifique a query em `backend/api.php` se necessário.

---

## 🔧 API Reference

### 📡 Endpoints Disponíveis

#### Tarefas

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/tasks` | Listar todas as tarefas |
| `POST` | `/api/tasks` | Criar nova tarefa |
| `PUT` | `/api/tasks` | Atualizar tarefa existente |
| `DELETE` | `/api/tasks` | Excluir tarefa |

#### Categorias

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/categories` | Listar categorias |

#### Usuários

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/users` | Listar usuários |

### 📝 Exemplo de Requisição

**Criar Nova Tarefa:**
```javascript
fetch('/api/tasks', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        title: 'Contatar cliente ABC',
        description: 'Follow-up da proposta enviada',
        category_id: 2,
        priority: 'Alta',
        due_date: '2024-01-15 14:00:00',
        user_id: 1
    })
})
```

---


## 🐛 Solução de Problemas

### ❌ Problemas Comuns

#### "Erro de conexão com o banco de dados"
- ✅ Verifique as credenciais em `backend/config.php`
- ✅ Confirme se o MySQL está rodando
- ✅ Teste a conexão manualmente

#### "Tarefas não carregam"
- ✅ Verifique se o banco foi criado corretamente
- ✅ Confirme se os scripts SQL foram executados
- ✅ Verifique o console do navegador para erros JavaScript

#### "Erro 404 na API"
- ✅ Confirme a configuração do servidor web
- ✅ Verifique se o arquivo `.htaccess` está correto (Apache)
- ✅ Teste acessando diretamente: `/backend/api.php/tasks`

#### "Interface não responsiva"
- ✅ Limpe o cache do navegador
- ✅ Verifique se o CSS está carregando corretamente
- ✅ Teste em modo incógnito

### 🔍 Debug

Para ativar o modo debug, adicione em `backend/config.php`:

```php
// Modo Debug (remover em produção)
ini_set('display_errors', 1);
error_reporting(E_ALL);
```

### 📞 Logs

Os logs de erro podem ser encontrados em:
- **Apache**: `/var/log/apache2/error.log`
- **Nginx**: `/var/log/nginx/error.log`
- **PHP**: Configurado no `php.ini`

---

## 🔒 Segurança

### 🛡️ Medidas Implementadas

- **Prepared Statements**: Proteção contra SQL Injection
- **Input Validation**: Validação de dados no frontend e backend
- **CORS Configuration**: Controle de acesso cross-origin
- **Error Handling**: Tratamento seguro de erros
- **Password Hashing**: Senhas criptografadas (se implementado login)

### 🔐 Recomendações de Produção

1. **HTTPS**: Use sempre conexão segura
2. **Firewall**: Configure regras de acesso ao banco
3. **Backup**: Implemente rotina de backup automático
4. **Updates**: Mantenha PHP e MySQL atualizados
5. **Monitoring**: Configure monitoramento de logs

---

## 🚀 Melhorias Futuras

### 📈 Roadmap

- [ ] **Sistema de Login**: Autenticação completa de usuários
- [ ] **Notificações**: Alertas por email para tarefas vencidas
- [ ] **Relatórios**: Gráficos e relatórios de produtividade
- [ ] **Integração CRM**: Conexão com sistemas de CRM
- [ ] **App Mobile**: Aplicativo nativo para iOS/Android
- [ ] **Colaboração**: Comentários e anexos em tarefas
- [ ] **Automação**: Workflows automáticos
- [ ] **Dashboard Gerencial**: Visão executiva com KPIs

### 🎯 Contribuições

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

## 👥 Suporte

### 📧 Contato

- **Email**: suporte@salestask.com
- **Documentação**: [docs.salestask.com](https://docs.salestask.com)
- **Issues**: Use o sistema de issues do GitHub

### 🤝 Comunidade

- **Discord**: [Comunidade SalesTask](https://discord.gg/salestask)
- **Forum**: [forum.salestask.com](https://forum.salestask.com)

---

## 🙏 Agradecimentos

Agradecemos a todos que contribuíram para este projeto:

- **Font Awesome** pelos ícones incríveis
- **Google Fonts** pela tipografia moderna
- **Comunidade PHP** pelas melhores práticas
- **Comunidade Open Source** pela inspiração

---

<div align="center">

**⭐ Se este projeto foi útil, considere dar uma estrela!**

![SalesTask](https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge)
![SalesTask](https://img.shields.io/badge/For-Sales%20Teams-blue?style=for-the-badge)

**© 2024 SalesTask. Todos os direitos reservados.**

</div>

