<?php

session_start();
header("Content-Type: application/json; charset=utf-8");

require_once __DIR__ . "/../config/database.php";

$input = json_decode(file_get_contents("php://input"), true) ?? $_POST;
$departmentId = trim($input["departmentId"] ?? "");
$password = $input["password"] ?? "";

if ($departmentId === "" || $password === "") {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Department ID and password are required"
    ]);
    exit;
}

$query = $pdo->prepare(
    "SELECT id, department_name, department_code, password_hash
     FROM departments
     WHERE UPPER(department_code) = UPPER(?)
     LIMIT 1"
);
$query->execute([$departmentId]);
$department = $query->fetch();

if (!$department) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Department ID not found"
    ]);
    exit;
}

if (!password_verify($password, $department["password_hash"])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Incorrect password"
    ]);
    exit;
}

session_regenerate_id(true);
$_SESSION["department"] = [
    "id" => $department["id"],
    "name" => $department["department_name"],
    "code" => $department["department_code"]
];

echo json_encode([
    "success" => true,
    "department" => $_SESSION["department"]
]);
