<?php

require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/filters.php';
require_once __DIR__ . '/../config/database.php';

try {

    $filters = getDateFilters();

    $startDate = $filters['start_date'];
    $endDate = $filters['end_date'];

    $stmt = $pdo->prepare(
        "SELECT
            s.id,
            s.name,
            s.age,
            s.gender,
            s.registration_date,
            s.status,
            v.name AS village_name,
            v.district,

            (
                SELECT COUNT(*)
                FROM enrollments e
                WHERE e.student_id = s.id
                AND e.enrollment_date BETWEEN ? AND ?
            ) AS total_enrollments

         FROM students s
         JOIN villages v
            ON s.village_id = v.id

         WHERE s.registration_date BETWEEN ? AND ?

         ORDER BY s.registration_date DESC, s.id ASC"
    );

    $stmt->execute([
        $startDate,
        $endDate,
        $startDate,
        $endDate
    ]);

    $students = $stmt->fetchAll();

    $genderDistribution = [
        "male" => 0,
        "female" => 0,
        "other" => 0
    ];

    $statusDistribution = [
        "active" => 0,
        "inactive" => 0
    ];

    $ageDistribution = [
        "6-8" => 0,
        "9-11" => 0,
        "12-14" => 0,
        "15-17" => 0,
        "other" => 0
    ];

    $totalAge = 0;

    foreach ($students as &$student) {

        $student['id'] =
            (int) $student['id'];

        $student['age'] =
            (int) $student['age'];

        $student['total_enrollments'] =
            (int) $student['total_enrollments'];

        $genderDistribution[$student['gender']]++;

        $statusDistribution[$student['status']]++;

        $age = $student['age'];

        $totalAge += $age;

        if ($age >= 6 && $age <= 8) {

            $ageDistribution['6-8']++;

        } elseif ($age >= 9 && $age <= 11) {

            $ageDistribution['9-11']++;

        } elseif ($age >= 12 && $age <= 14) {

            $ageDistribution['12-14']++;

        } elseif ($age >= 15 && $age <= 17) {

            $ageDistribution['15-17']++;

        } else {

            $ageDistribution['other']++;
        }
    }

    unset($student);

    $totalStudents = count($students);

    $averageAge = $totalStudents > 0

        ? round($totalAge / $totalStudents, 2)

        : null;

    sendResponse([
        "filters" => $filters,
        "total_students" => $totalStudents,
        "average_age" => $averageAge,
        "gender_distribution" => $genderDistribution,
        "status_distribution" => $statusDistribution,
        "age_distribution" => $ageDistribution,
        "students" => $students

    ], "Student analytics retrieved successfully");

} catch (Throwable $e) {

    error_log($e->getMessage());

    sendError(
        "Unable to retrieve student analytics",
        500
    );
}