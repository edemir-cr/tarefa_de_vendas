<?php
require_once 'config.php';

// Obter método HTTP e endpoint
$method = $_SERVER['REQUEST_METHOD'];
$request = $_SERVER['REQUEST_URI'];
$path = parse_url($request, PHP_URL_PATH);
$path_parts = explode('/', trim($path, '/'));

// Remover partes desnecessárias do caminho
$endpoint = end($path_parts);

// Obter dados JSON do corpo da requisição
$input = json_decode(file_get_contents('php://input'), true);

try {
    $pdo = getConnection();
    
    switch ($endpoint) {
        case 'tasks':
            handleTasks($pdo, $method, $input);
            break;
        case 'categories':
            handleCategories($pdo, $method);
            break;
        case 'users':
            handleUsers($pdo, $method);
            break;
        default:
            jsonResponse(['error' => 'Endpoint não encontrado'], 404);
    }
} catch (Exception $e) {
    jsonResponse(['error' => 'Erro interno do servidor: ' . $e->getMessage()], 500);
}

// Função para gerenciar tarefas
function handleTasks($pdo, $method, $input) {
    switch ($method) {
        case 'GET':
            getTasks($pdo);
            break;
        case 'POST':
            createTask($pdo, $input);
            break;
        case 'PUT':
            updateTask($pdo, $input);
            break;
        case 'DELETE':
            deleteTask($pdo, $input);
            break;
        default:
            jsonResponse(['error' => 'Método não permitido'], 405);
    }
}

// Obter todas as tarefas
function getTasks($pdo) {
    $sql = "SELECT t.*, c.name as category_name, u.username 
            FROM tasks t 
            LEFT JOIN categories c ON t.category_id = c.id 
            LEFT JOIN users u ON t.user_id = u.id 
            ORDER BY t.created_at DESC";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute();
    $tasks = $stmt->fetchAll();
    
    jsonResponse(['tasks' => $tasks]);
}

// Criar nova tarefa
function createTask($pdo, $input) {
    $required_fields = ['title'];
    $errors = validateInput($input, $required_fields);
    
    if (!empty($errors)) {
        jsonResponse(['errors' => $errors], 400);
    }
    
    $sql = "INSERT INTO tasks (title, description, category_id, priority, due_date, user_id) 
            VALUES (:title, :description, :category_id, :priority, :due_date, :user_id)";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':title' => $input['title'],
        ':description' => $input['description'] ?? '',
        ':category_id' => $input['category_id'] ?? null,
        ':priority' => $input['priority'] ?? 'Média',
        ':due_date' => $input['due_date'] ?? null,
        ':user_id' => $input['user_id'] ?? null
    ]);
    
    $task_id = $pdo->lastInsertId();
    jsonResponse(['message' => 'Tarefa criada com sucesso', 'task_id' => $task_id], 201);
}

// Atualizar tarefa
function updateTask($pdo, $input) {
    if (!isset($input['id'])) {
        jsonResponse(['error' => 'ID da tarefa é obrigatório'], 400);
    }
    
    $sql = "UPDATE tasks SET 
            title = :title,
            description = :description,
            category_id = :category_id,
            priority = :priority,
            due_date = :due_date,
            status = :status,
            user_id = :user_id,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = :id";
    
    $stmt = $pdo->prepare($sql);
    $result = $stmt->execute([
        ':id' => $input['id'],
        ':title' => $input['title'],
        ':description' => $input['description'] ?? '',
        ':category_id' => $input['category_id'] ?? null,
        ':priority' => $input['priority'] ?? 'Média',
        ':due_date' => $input['due_date'] ?? null,
        ':status' => $input['status'] ?? 'Pendente',
        ':user_id' => $input['user_id'] ?? null
    ]);
    
    if ($stmt->rowCount() > 0) {
        jsonResponse(['message' => 'Tarefa atualizada com sucesso']);
    } else {
        jsonResponse(['error' => 'Tarefa não encontrada'], 404);
    }
}

// Deletar tarefa
function deleteTask($pdo, $input) {
    if (!isset($input['id'])) {
        jsonResponse(['error' => 'ID da tarefa é obrigatório'], 400);
    }
    
    $sql = "DELETE FROM tasks WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([':id' => $input['id']]);
    
    if ($stmt->rowCount() > 0) {
        jsonResponse(['message' => 'Tarefa deletada com sucesso']);
    } else {
        jsonResponse(['error' => 'Tarefa não encontrada'], 404);
    }
}

// Função para gerenciar categorias
function handleCategories($pdo, $method) {
    if ($method === 'GET') {
        $sql = "SELECT * FROM categories ORDER BY name";
        $stmt = $pdo->prepare($sql);
        $stmt->execute();
        $categories = $stmt->fetchAll();
        
        jsonResponse(['categories' => $categories]);
    } else {
        jsonResponse(['error' => 'Método não permitido'], 405);
    }
}

// Função para gerenciar usuários
function handleUsers($pdo, $method) {
    if ($method === 'GET') {
        $sql = "SELECT id, username, email FROM users ORDER BY username";
        $stmt = $pdo->prepare($sql);
        $stmt->execute();
        $users = $stmt->fetchAll();
        
        jsonResponse(['users' => $users]);
    } else {
        jsonResponse(['error' => 'Método não permitido'], 405);
    }
}
?>

