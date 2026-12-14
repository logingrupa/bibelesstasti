<?php

declare(strict_types=1);

if (!in_array($_SERVER['REQUEST_METHOD'], ['GET', 'HEAD'], true)) {
    header('Allow: GET, HEAD');
    http_response_code(405);
    exit;
}

$directory = __DIR__ . '/dist/';
$routes = json_decode(file_get_contents($directory . 'routes.json'), true, flags: JSON_THROW_ON_ERROR);
$path = substr(explode('?', $_SERVER['REQUEST_URI'], 2)[0], 1);

if (!preg_match('~' . $routes['pattern'] . '~D', $path, $selection)) {
    http_response_code(404);
    exit;
}

$chapter = $selection[1];
$verseNumber = (int) ($selection[2] ?? 0);

if (!isset($routes['counts'][$chapter]) || $verseNumber > $routes['counts'][$chapter]) {
    http_response_code(404);
    exit;
}

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');

$template = file_get_contents($directory . $chapter . 'index.html');
echo str_replace(
    ['="../../', '<!--social-->'],
    ['="/dist/', '<meta name="library-root" content="/">'],
    $template
);
