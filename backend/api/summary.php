<?php

require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/filters.php';
require_once __DIR__ . '/../config/database.php';

function getCount($pdo, $sql, $params = [])
{
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    return (int) $stmt->fetchColumn();
}

function getPeriodStats($pdo, $startDate, $endDate)
{
    $params = [$startDate, $endDate];

    $students = getCount(
        $pdo,
        "SELECT COUNT(*) FROM students
         WHERE registration_date BETWEEN ? AND ?",
        $params
    );

    $villages = getCount(
        $pdo,
        "SELECT COUNT(DISTINCT s.village_id)
         FROM enrollments e
         JOIN students s ON e.student_id = s.id
         WHERE e.enrollment_date BETWEEN ? AND ?",
        $params
    );

    $volunteers = getCount(
        $pdo,
        "SELECT COUNT(*) FROM volunteers
         WHERE joining_date BETWEEN ? AND ?
         AND status = 'active'",
        $params
    );

    $programmes = getCount(
        $pdo,
        "SELECT COUNT(*) FROM programmes
         WHERE start_date BETWEEN ? AND ?",
        $params
    );

    $enrollments = getCount(
        $pdo,
        "SELECT COUNT(*) FROM enrollments
         WHERE enrollment_date BETWEEN ? AND ?",
        $params
    );

    $stmt = $pdo->prepare(
        "SELECT
            COUNT(*) AS total,
            SUM(CASE WHEN status = 'present'
                THEN 1 ELSE 0 END) AS present
         FROM attendance
         WHERE attendance_date BETWEEN ? AND ?"
    );

    $stmt->execute($params);

    $attendance = $stmt->fetch();

    $attendanceRate = $attendance['total'] > 0
        ? round(
            ($attendance['present'] /
             $attendance['total']) * 100,
            2
        )
        : null;

    return [
        "students" => $students,
        "villages" => $villages,
        "volunteers" => $volunteers,
        "programmes" => $programmes,
        "enrollments" => $enrollments,
        "attendance_rate" => $attendanceRate
    ];
}

try {

    $filters = getDateFilters();

    $current = getPeriodStats(
        $pdo,
        $filters['start_date'],
        $filters['end_date']
    );

    $previous = getPeriodStats(
        $pdo,
        $filters['previous_start_date'],
        $filters['previous_end_date']
    );

    $changes = [];

    foreach ($current as $key => $value) {

        $changes[$key] =
            $value === null || $previous[$key] === null
            ? null
            : calculateChange($value, $previous[$key]);
    }

    $totals = [
        "students" => getCount(
            $pdo,
            "SELECT COUNT(*) FROM students"
        ),

        "villages" => getCount(
            $pdo,
            "SELECT COUNT(*) FROM villages"
        ),

        "active_volunteers" => getCount(
            $pdo,
            "SELECT COUNT(*) FROM volunteers
             WHERE status = 'active'"
        ),

        "programmes" => getCount(
            $pdo,
            "SELECT COUNT(*) FROM programmes"
        ),

        "enrollments" => getCount(
            $pdo,
            "SELECT COUNT(*) FROM enrollments"
        ),

        "attendance_records" => getCount(
            $pdo,
            "SELECT COUNT(*) FROM attendance"
        )
    ];

    sendResponse([
        "filters" => $filters,
        "totals" => $totals,
        "current_period" => $current,
        "previous_period" => $previous,
        "percentage_changes" => $changes
    ], "Dashboard summary retrieved successfully");

} catch (Throwable $e) {

    error_log($e->getMessage());

    sendError("Unable to retrieve dashboard summary", 500);
}