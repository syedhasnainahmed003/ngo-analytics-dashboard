<?php

require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/filters.php';
require_once __DIR__ . '/../config/database.php';

function getMonthlyEnrollments($pdo, $startDate, $endDate)
{
    $stmt = $pdo->prepare(
        "SELECT
            DATE_FORMAT(enrollment_date, '%Y-%m') AS month,
            COUNT(*) AS total
         FROM enrollments
         WHERE enrollment_date BETWEEN ? AND ?
         GROUP BY DATE_FORMAT(enrollment_date, '%Y-%m')
         ORDER BY month ASC"
    );

    $stmt->execute([$startDate, $endDate]);

    $records = $stmt->fetchAll();

    $monthlyData = [];

    foreach ($records as $record) {
        $monthlyData[$record['month']] =
            (int) $record['total'];
    }

    $start = new DateTime($startDate);
    $start->modify('first day of this month');

    $end = new DateTime($endDate);
    $end->modify('first day of this month');

    $result = [];

    while ($start <= $end) {

        $month = $start->format('Y-m');

        $result[] = [
            "month" => $month,
            "label" => $start->format('M Y'),
            "total" => $monthlyData[$month] ?? 0
        ];

        $start->modify('+1 month');
    }

    return $result;
}

try {

    $filters = getDateFilters();

    $current = getMonthlyEnrollments(
        $pdo,
        $filters['start_date'],
        $filters['end_date']
    );

    $previous = getMonthlyEnrollments(
        $pdo,
        $filters['previous_start_date'],
        $filters['previous_end_date']
    );

    $currentTotal = array_sum(
        array_column($current, 'total')
    );

    $previousTotal = array_sum(
        array_column($previous, 'total')
    );

    $stmt = $pdo->prepare(
        "SELECT status, COUNT(*) AS total
         FROM enrollments
         WHERE enrollment_date BETWEEN ? AND ?
         GROUP BY status"
    );

    $stmt->execute([
        $filters['start_date'],
        $filters['end_date']
    ]);

    $statusData = [
        "active" => 0,
        "completed" => 0,
        "withdrawn" => 0
    ];

    foreach ($stmt->fetchAll() as $row) {

        $statusData[$row['status']] =
            (int) $row['total'];
    }

    sendResponse([
        "filters" => $filters,
        "current_period" => $current,
        "previous_period" => $previous,
        "current_total" => $currentTotal,
        "previous_total" => $previousTotal,
        "percentage_change" => calculateChange(
            $currentTotal,
            $previousTotal
        ),
        "status_distribution" => $statusData
    ], "Enrollment analytics retrieved successfully");

} catch (Throwable $e) {

    error_log($e->getMessage());

    sendError(
        "Unable to retrieve enrollment analytics",
        500
    );
}