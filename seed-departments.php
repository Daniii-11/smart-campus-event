<?php

require_once __DIR__ . "/config/database.php";

$departments = [
    ["Computer Science", "CS_DEPT", "CS@123"],
    ["Computer Application", "CA_DEPT", "CA@123"],
    ["Tamil", "TAMIL_DEPT", "TAMIL@123"],
    ["English", "ENGLISH_DEPT", "ENG@123"]
];

$query = $pdo->prepare(
    "INSERT INTO departments
        (department_name, department_code, password_hash)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
        department_name = ?,
        password_hash = ?"
);

foreach ($departments as [$name, $code, $plainPassword]) {
    $passwordHash = password_hash($plainPassword, PASSWORD_DEFAULT);
    $query->execute([$name, $code, $passwordHash, $name, $passwordHash]);
}

echo "Four departments saved successfully. Delete seed-departments.php after running it.";
