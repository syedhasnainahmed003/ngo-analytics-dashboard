<?php

require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/filters.php';
require_once __DIR__ . '/../config/database.php';

try {

    $filters = getDateFilters();

    $startDate = $filters['start_date'];
    $endDate = $filters['end_date'];

    $type = $_GET['type'] ?? 'enrollments';
    $month = $_GET['month'] ?? '';
    $category = $_GET['category'] ?? '';
    $villageId = $_GET['village_id'] ?? '';

    $allowedTypes = [
        'enrollments',
        'attendance',
        'programmes',
        'students',
        'volunteers'
    ];

    if (!in_array($type, $allowedTypes, true)) {
        sendError("Invalid record type");
    }

    // Validate month filter

    if ($month !== '') {

        if (
            !is_string($month) ||
            !preg_match('/^\d{4}-(0[1-9]|1[0-2])$/', $month)
        ) {
            sendError("Invalid month. Use YYYY-MM");
        }

        $monthStart = $month . '-01';

        $monthEnd = date(
            'Y-m-t',
            strtotime($monthStart)
        );

        $startDate = max($startDate, $monthStart);
        $endDate = min($endDate, $monthEnd);
    }

    // Validate village filter

    if ($villageId !== '') {

        if (
            !is_string($villageId) ||
            !ctype_digit($villageId) ||
            (int) $villageId <= 0
        ) {
            sendError("Invalid village ID");
        }

        $villageId = (int) $villageId;
    }

    // Validate category filter

    $allowedCategories = [
        'Basic Education',
        'Digital Literacy',
        'English Learning',
        'Mathematics Learning',
        'Skill Development',
        'Reading and Writing'
    ];

    if ($category !== '') {

        if (!in_array($category, $allowedCategories, true)) {
            sendError("Invalid programme category");
        }

        if (!in_array($type, [
            'enrollments',
            'attendance',
            'programmes'
        ], true)) {
            sendError("Category filter is not supported for this type");
        }
    }

    // Return empty records if dates do not overlap

    if ($startDate > $endDate) {

        sendResponse([
            "type" => $type,
            "filters" => $filters,
            "total_records" => 0,
            "records" => []
        ], "No matching records");
    }

    $params = [$startDate, $endDate];

    $categoryColumn = null;

    switch ($type) {

        case 'enrollments':

            $sql = "SELECT
                        e.id,
                        s.id AS student_id,
                        p.name AS programme_name,
                        v.name AS village_name,
                        e.enrollment_date,
                        e.status
                    FROM enrollments e
                    JOIN students s
                        ON e.student_id = s.id
                    JOIN programmes p
                        ON e.programme_id = p.id
                    JOIN villages v
                        ON p.village_id = v.id
                    WHERE e.enrollment_date BETWEEN ? AND ?";

            $villageColumn = 'p.village_id';
            $categoryColumn = 'p.name';
            $orderColumn = 'e.enrollment_date';
            $idColumn = 'e.id';

            break;

        case 'attendance':

            $sql = "SELECT
                        a.id,
                        s.id AS student_id,
                        p.name AS programme_name,
                        v.name AS village_name,
                        a.attendance_date,
                        a.status
                    FROM attendance a
                    JOIN enrollments e
                        ON a.enrollment_id = e.id
                    JOIN students s
                        ON e.student_id = s.id
                    JOIN programmes p
                        ON e.programme_id = p.id
                    JOIN villages v
                        ON p.village_id = v.id
                    WHERE a.attendance_date BETWEEN ? AND ?";

            $villageColumn = 'p.village_id';
            $categoryColumn = 'p.name';
            $orderColumn = 'a.attendance_date';
            $idColumn = 'a.id';

            break;

        case 'programmes':

            $sql = "SELECT
                        p.id,
                        p.name AS programme_name,
                        v.name AS village_name,
                        vol.name AS volunteer_name,
                        p.start_date,
                        p.end_date,
                        p.status
                    FROM programmes p
                    JOIN villages v
                        ON p.village_id = v.id
                    JOIN volunteers vol
                        ON p.volunteer_id = vol.id
                    WHERE p.end_date >= ?
                    AND p.start_date <= ?";

            $villageColumn = 'p.village_id';
            $categoryColumn = 'p.name';
            $orderColumn = 'p.start_date';
            $idColumn = 'p.id';

            break;

        case 'students':

            $sql = "SELECT
                        s.id,
                        s.age,
                        s.gender,
                        v.name AS village_name,
                        s.registration_date,
                        s.status
                    FROM students s
                    JOIN villages v
                        ON s.village_id = v.id
                    WHERE s.registration_date BETWEEN ? AND ?";

            $villageColumn = 's.village_id';
            $orderColumn = 's.registration_date';
            $idColumn = 's.id';

            break;

        case 'volunteers':

            $sql = "SELECT
                        vol.id,
                        vol.name AS volunteer_name,
                        v.name AS village_name,
                        vol.joining_date,
                        vol.status
                    FROM volunteers vol
                    JOIN villages v
                        ON vol.village_id = v.id
                    WHERE vol.joining_date BETWEEN ? AND ?";

            $villageColumn = 'vol.village_id';
            $orderColumn = 'vol.joining_date';
            $idColumn = 'vol.id';

            break;
    }

    // Apply village filter

    if ($villageId !== '') {

        $sql .= " AND $villageColumn = ?";

        $params[] = $villageId;
    }

    // Apply programme category filter

    if ($category !== '' && $categoryColumn !== null) {

        $sql .= " AND SUBSTRING_INDEX(
                    $categoryColumn, ' - ', 1
                  ) = ?";

        $params[] = $category;
    }

    // Sort records

    $sql .= " ORDER BY $orderColumn DESC, $idColumn ASC";

    $stmt = $pdo->prepare($sql);

    $stmt->execute($params);

    $records = $stmt->fetchAll();

    sendResponse([
        "type" => $type,
        "filters" => $filters,
        "applied_filters" => [
            "start_date" => $startDate,
            "end_date" => $endDate,
            "month" => $month,
            "category" => $category,
            "village_id" => $villageId
        ],
        "total_records" => count($records),
        "records" => $records

    ], "Records retrieved successfully");

} catch (Throwable $e) {

    error_log($e->getMessage());

    sendError(
        "Unable to retrieve records",
        500
    );
}