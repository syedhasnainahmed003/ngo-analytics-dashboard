<?php

require_once __DIR__ . '/config/database.php';

$stmt = $pdo->query("SELECT COUNT(*) FROM students");

$totalStudents = $stmt->fetchColumn();

echo "<h1>NGO Analytics Dashboard</h1>";

echo "<p>PHP Backend is running successfully!</p>";

echo "<p>Database connected successfully!</p>";

echo "<p>Total Students: " . $totalStudents . "</p>";