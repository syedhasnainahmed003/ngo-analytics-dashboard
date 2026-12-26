<?php

require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/filters.php';
require_once __DIR__ . '/../config/database.php';

try {

    $filters = getDateFilters();

    $startDate = $filters['start_date'];
    $endDate = $filters['end_date'];

    // Retrieve programme details

    $stmt = $pdo->prepare(
        "SELECT
            p.id,
            p.name,
            p.description,
            p.start_date,
            p.end_date,
            p.status,
            v.name AS village_name,
            vol.name AS volunteer_name,
            COUNT(e.id) AS total_enrollments
         FROM programmes p
         JOIN villages v
            ON p.village_id = v.id
         JOIN volunteers vol
            ON p.volunteer_id = vol.id
         LEFT JOIN enrollments e
            ON p.id = e.programme_id
            AND e.enrollment_date BETWEEN ? AND ?
         WHERE p.start_date <= ?
         AND p.end_date >= ?
         GROUP BY
            p.id,
            p.name,
            p.description,
            p.start_date,
            p.end_date,
            p.status,
            v.name,
            vol.name
         ORDER BY total_enrollments DESC, p.id ASC"
    );

    $stmt->execute([
        $startDate,
        $endDate,
        $endDate,
        $startDate
    ]);

    $programmes = $stmt->fetchAll();

    $statusDistribution = [
        "upcoming" => 0,
        "active" => 0,
        "completed" => 0
    ];

    $categoryDistribution = [];

    $totalEnrollments = 0;

    foreach ($programmes as &$programme) {

        $programme['id'] =
            (int) $programme['id'];

        $programme['total_enrollments'] =
            (int) $programme['total_enrollments'];

        $statusDistribution[$programme['status']]++;

        $totalEnrollments +=
            $programme['total_enrollments'];

        $category = explode(
            ' - ',
            $programme['name']
        )[0];

        if (!isset($categoryDistribution[$category])) {

            $categoryDistribution[$category] = [
                "category" => $category,
                "total_programmes" => 0,
                "total_enrollments" => 0
            ];
        }

        $categoryDistribution[$category]
            ['total_programmes']++;

        $categoryDistribution[$category]
            ['total_enrollments'] +=
                $programme['total_enrollments'];
    }

    unset($programme);

    sendResponse([
        "filters" => $filters,
        "total_programmes" => count($programmes),
        "total_enrollments" => $totalEnrollments,
        "status_distribution" => $statusDistribution,
        "category_distribution" =>
            array_values($categoryDistribution),
        "programmes" => $programmes
    ], "Programme analytics retrieved successfully");

} catch (Throwable $e) {

    error_log($e->getMessage());

    sendError(
        "Unable to retrieve programme analytics",
        500
    );
}