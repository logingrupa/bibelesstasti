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
$needsSlash = !str_ends_with($path, '/');

if (!preg_match('~' . $routes['pattern'] . '~D', $needsSlash ? $path . '/' : $path, $selection)) {
    http_response_code(404);
    exit;
}

$chapter = $selection[1];
$verseNumber = (int) ($selection[2] ?? 0);

$lastVerse = $routes['counts'][$chapter] ?? null;
if ($lastVerse === null) {
    http_response_code(404);
    exit;
}

header('Content-Type: text/html; charset=utf-8');
if ($verseNumber > $lastVerse) {
    http_response_code(404);
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    $translation = isset($selection[3]) ? $selection[3] . '/' : '';
    $lastPath = '/' . $chapter . $lastVerse . '/' . $translation;
    $page = strtr(file_get_contents($directory . 'missing-verse.html'), [
        '<!--lastVerse-->' => $lastVerse . '. ',
        'href="./"' => 'href="' . htmlspecialchars($lastPath, ENT_QUOTES, 'UTF-8') . '"',
    ]);
    header('Content-Length: ' . strlen($page));
    if ($_SERVER['REQUEST_METHOD'] !== 'HEAD') {
        echo $page;
    }
    exit;
}

if ($needsSlash) {
    $query = $_SERVER['QUERY_STRING'] ?? '';
    header('Location: /' . $selection[0] . ($query === '' ? '' : '?' . $query), true, 301);
    exit;
}

header('Cache-Control: no-cache');

$template = file_get_contents($directory . $chapter . 'index.html');
echo str_replace(
    ['="../../', '<!--social-->'],
    ['="/dist/', '<meta name="library-root" content="/">'],
    $template
);
