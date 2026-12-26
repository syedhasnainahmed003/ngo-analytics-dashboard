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
            vol.id,
            vol.name,
            vol.joining_date,
            vol.status,
            v.name AS village_name,
            v.district,

            (
                SELECT COUNT(*)
                FROM programmes p
                WHERE p.volunteer_id = vol.id
                AND p.start_date <= ?
                AND p.end_date >= ?
            ) AS total_programmes,

            (
                SELECT COUNT(*)
                FROM programmes p
                WHERE p.volunteer_id = vol.id
                AND p.status = 'active'
                AND p.start_date <= ?
                AND p.end_date >= ?
            ) AS active_programmes

         FROM volunteers vol
         JOIN villages v
            ON vol.village_id = v.id

         WHERE vol.joining_date <= ?

         ORDER BY total_programmes DESC, vol.id ASC"
    );

    $stmt->execute([
        $endDate,
        $startDate,
        $endDate,
        $startDate,
        $endDate
    ]);

    $volunteers = $stmt->fetchAll();

    $statusDistribution = [
        "active" => 0,
        "inactive" => 0
    ];

    $villageDistribution = [];

    $newVolunteers = 0;

    $assignedVolunteers = 0;

    foreach ($volunteers as &$volunteer) {

        $volunteer['id'] =
            (int) $volunteer['id'];

        $volunteer['total_programmes'] =
            (int) $volunteer['total_programmes'];

        $volunteer['active_programmes'] =
            (int) $volunteer['active_programmes'];

        $statusDistribution[$volunteer['status']]++;

        if (
            $volunteer['joining_date'] >= $startDate &&
            $volunteer['joining_date'] <= $endDate
        ) {
            $newVolunteers++;
        }

        if ($volunteer['total_programmes'] > 0) {
            $assignedVolunteers++;
        }

        $village = $volunteer['village_name'];

        if (!isset($villageDistribution[$village])) {

            $villageDistribution[$village] = [
                "village" => $village,
                "total_volunteers" => 0,
                "active_volunteers" => 0,
                "inactive_volunteers" => 0
            ];
        }

        $villageDistribution[$village]
            ['total_volunteers']++;

        if ($volunteer['status'] === 'active') {

            $villageDistribution[$village]
                ['active_volunteers']++;

        } else {

            $villageDistribution[$village]
                ['inactive_volunteers']++;
        }
    }

    unset($volunteer);

    $totalVolunteers = count($volunteers);

    sendResponse([
        "filters" => $filters,
        "total_volunteers" => $totalVolunteers,
        "new_volunteers" => $newVolunteers,
        "assigned_volunteers" => $assignedVolunteers,
        "unassigned_volunteers" =>
            $totalVolunteers - $assignedVolunteers,
        "status_distribution" => $statusDistribution,
        "village_distribution" =>
            array_values($villageDistribution),
        "volunteers" => $volunteers

    ], "Volunteer analytics retrieved successfully");

} catch (Throwable $e) {

    error_log($e->getMessage());

    sendError(
        "Unable to retrieve volunteer analytics",
        500
    );
}