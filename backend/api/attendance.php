<?php

require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/filters.php';
require_once __DIR__ . '/../config/database.php';

function getAttendanceStats($pdo, $startDate, $endDate)
{
    $stmt = $pdo->prepare(
        "SELECT
            COUNT(*) AS total,
            SUM(CASE WHEN status = 'present'
                THEN 1 ELSE 0 END) AS present,
            SUM(CASE WHEN status = 'absent'
                THEN 1 ELSE 0 END) AS absent
         FROM attendance
         WHERE attendance_date BETWEEN ? AND ?"
    );

    $stmt->execute([$startDate, $endDate]);

    $row = $stmt->fetch();

    $total = (int) $row['total'];
    $present = (int) $row['present'];
    $absent = (int) $row['absent'];

    return [
        "total" => $total,
        "present" => $present,
        "absent" => $absent,
        "attendance_rate" => $total > 0
            ? round(($present / $total) * 100, 2)
            : null
    ];
}

function getMonthlyAttendance($pdo, $startDate, $endDate)
{
    $stmt = $pdo->prepare(
        "SELECT
            DATE_FORMAT(attendance_date, '%Y-%m') AS month,
            COUNT(*) AS total,
            SUM(CASE WHEN status = 'present'
                THEN 1 ELSE 0 END) AS present,
            SUM(CASE WHEN status = 'absent'
                THEN 1 ELSE 0 END) AS absent
         FROM attendance
         WHERE attendance_date BETWEEN ? AND ?
         GROUP BY DATE_FORMAT(attendance_date, '%Y-%m')
         ORDER BY month ASC"
    );

    $stmt->execute([$startDate, $endDate]);

    $monthlyData = [];

    foreach ($stmt->fetchAll() as $row) {

        $monthlyData[$row['month']] = [
            "total" => (int) $row['total'],
            "present" => (int) $row['present'],
            "absent" => (int) $row['absent']
        ];
    }

    $start = new DateTime($startDate);
    $start->modify('first day of this month');

    $end = new DateTime($endDate);
    $end->modify('first day of this month');

    $result = [];

    while ($start <= $end) {

        $month = $start->format('Y-m');

        $data = $monthlyData[$month] ?? [
            "total" => 0,
            "present" => 0,
            "absent" => 0
        ];

        $result[] = [
            "month" => $month,
            "label" => $start->format('M Y'),
            "total" => $data['total'],
            "present" => $data['present'],
            "absent" => $data['absent'],
            "attendance_rate" => $data['total'] > 0
                ? round(
                    ($data['present'] / $data['total']) * 100,
                    2
                )
                : null
        ];

        $start->modify('+1 month');
    }

    return $result;
}

try {

    $filters = getDateFilters();

    $current = getAttendanceStats(
        $pdo,
        $filters['start_date'],
        $filters['end_date']
    );

    $previous = getAttendanceStats(
        $pdo,
        $filters['previous_start_date'],
        $filters['previous_end_date']
    );

    $currentMonthly = getMonthlyAttendance(
        $pdo,
        $filters['start_date'],
        $filters['end_date']
    );

    $previousMonthly = getMonthlyAttendance(
        $pdo,
        $filters['previous_start_date'],
        $filters['previous_end_date']
    );

    $rateChange =
        $current['attendance_rate'] !== null &&
        $previous['attendance_rate'] !== null

        ? calculateChange(
            $current['attendance_rate'],
            $previous['attendance_rate']
        )

        : null;

    $percentagePointChange =
        $current['attendance_rate'] !== null &&
        $previous['attendance_rate'] !== null

        ? round(
            $current['attendance_rate'] -
            $previous['attendance_rate'],
            2
        )

        : null;

    sendResponse([
        "filters" => $filters,
        "current_summary" => $current,
        "previous_summary" => $previous,
        "current_period" => $currentMonthly,
        "previous_period" => $previousMonthly,
        "percentage_change" => $rateChange,
        "percentage_point_change" => $percentagePointChange
    ], "Attendance analytics retrieved successfully");

} catch (Throwable $e) {

    error_log($e->getMessage());

    sendError(
        "Unable to retrieve attendance analytics",
        500
    );
}