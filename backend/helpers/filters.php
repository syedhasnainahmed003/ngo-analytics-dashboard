<?php

require_once __DIR__ . '/response.php';

date_default_timezone_set('Asia/Kolkata');

function isValidDate($date)
{
    if (!is_string($date)) {
        return false;
    }

    $d = DateTime::createFromFormat('!Y-m-d', $date);

    return $d && $d->format('Y-m-d') === $date;
}

function getDateFilters()
{
    $startDate = $_GET['start_date'] ?? '2026-07-01';

    $endDate = $_GET['end_date'] ?? date('Y-m-d');

    if (!isValidDate($startDate) ||
        !isValidDate($endDate)) {

        sendError("Invalid date format. Use YYYY-MM-DD");
    }

    if ($startDate > $endDate) {
        sendError("Start date cannot be after end date");
    }

    $start = new DateTime($startDate);
    $end = new DateTime($endDate);

    $days = $start->diff($end)->days + 1;

    $previousEnd = clone $start;
    $previousEnd->modify('-1 day');

    $previousStart = clone $start;
    $previousStart->modify("-$days days");

    return [
        "start_date" => $startDate,
        "end_date" => $endDate,
        "previous_start_date" =>
            $previousStart->format('Y-m-d'),
        "previous_end_date" =>
            $previousEnd->format('Y-m-d'),
        "total_days" => $days
    ];
}

function calculateChange($current, $previous)
{
    if ($previous == 0) {
        return $current == 0 ? 0 : null;
    }

    return round(
        (($current - $previous) / $previous) * 100,
        2
    );
}