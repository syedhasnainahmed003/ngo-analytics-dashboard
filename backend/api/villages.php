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
            v.id,
            v.name,
            v.district,
            v.state,

            (
                SELECT COUNT(*)
                FROM students s
                WHERE s.village_id = v.id
                AND s.registration_date BETWEEN ? AND ?
            ) AS total_students,

            (
                SELECT COUNT(*)
                FROM volunteers vol
                WHERE vol.village_id = v.id
                AND vol.status = 'active'
                AND vol.joining_date <= ?
            ) AS active_volunteers,

            (
                SELECT COUNT(*)
                FROM programmes p
                WHERE p.village_id = v.id
                AND p.start_date <= ?
                AND p.end_date >= ?
            ) AS total_programmes,

            (
                SELECT COUNT(*)
                FROM enrollments e
                JOIN programmes p
                    ON e.programme_id = p.id
                WHERE p.village_id = v.id
                AND e.enrollment_date BETWEEN ? AND ?
            ) AS total_enrollments,

            (
                SELECT COUNT(*)
                FROM attendance a
                JOIN enrollments e
                    ON a.enrollment_id = e.id
                JOIN programmes p
                    ON e.programme_id = p.id
                WHERE p.village_id = v.id
                AND a.attendance_date BETWEEN ? AND ?
            ) AS total_attendance,

            (
                SELECT COUNT(*)
                FROM attendance a
                JOIN enrollments e
                    ON a.enrollment_id = e.id
                JOIN programmes p
                    ON e.programme_id = p.id
                WHERE p.village_id = v.id
                AND a.status = 'present'
                AND a.attendance_date BETWEEN ? AND ?
            ) AS present_count

         FROM villages v
         ORDER BY total_enrollments DESC, v.name ASC"
    );

    $stmt->execute([
        $startDate,
        $endDate,
        $endDate,
        $endDate,
        $startDate,
        $startDate,
        $endDate,
        $startDate,
        $endDate,
        $startDate,
        $endDate
    ]);

    $villages = $stmt->fetchAll();

    $villagesReached = 0;

    foreach ($villages as &$village) {

        $village['id'] =
            (int) $village['id'];

        $village['total_students'] =
            (int) $village['total_students'];

        $village['active_volunteers'] =
            (int) $village['active_volunteers'];

        $village['total_programmes'] =
            (int) $village['total_programmes'];

        $village['total_enrollments'] =
            (int) $village['total_enrollments'];

        $village['total_attendance'] =
            (int) $village['total_attendance'];

        $village['present_count'] =
            (int) $village['present_count'];

        $village['absent_count'] =
            $village['total_attendance'] -
            $village['present_count'];

        $village['attendance_rate'] =
            $village['total_attendance'] > 0

            ? round(
                ($village['present_count'] /
                 $village['total_attendance']) * 100,
                2
            )

            : null;

        if ($village['total_enrollments'] > 0) {
            $villagesReached++;
        }
    }

    unset($village);

    sendResponse([
        "filters" => $filters,
        "total_villages" => count($villages),
        "villages_reached" => $villagesReached,
        "villages" => $villages
    ], "Village analytics retrieved successfully");

} catch (Throwable $e) {

    error_log($e->getMessage());

    sendError(
        "Unable to retrieve village analytics",
        500
    );
}