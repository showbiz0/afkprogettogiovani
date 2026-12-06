<?php
// QR code landing: records the scan in Matomo, then redirects.
// Tracking happens server-side, so ad blockers can't stop it and nothing waits on it for long.
// The destination is set in destination.json, editable from Pages CMS ("QR code").

$destination = 'https://www.afkprogettogiovani.it/';
$config = json_decode((string) @file_get_contents(__DIR__ . '/destination.json'), true);
if (is_array($config) && isset($config['url']) && preg_match('#^https?://\S+$#', trim($config['url']))) {
    $destination = trim($config['url']);
}

$matomoUrl = 'https://www.afkprogettogiovani.it/stats/matomo.php';
$siteId = 1;

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET') {
    $params = [
        'idsite' => $siteId,
        'rec' => 1,
        'apiv' => 1,
        'send_image' => 0,
        'rand' => bin2hex(random_bytes(4)),
        'url' => 'https://www.afkprogettogiovani.it/qrcode',
        'action_name' => 'QR code',
        // Visitor's browser details, so Matomo can tell devices apart and filter bots.
        'ua' => $_SERVER['HTTP_USER_AGENT'] ?? '',
        'lang' => $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '',
        'urlref' => $_SERVER['HTTP_REFERER'] ?? '',
    ];
    $trackUrl = $matomoUrl . '?' . http_build_query($params);

    try {
        if (function_exists('curl_init')) {
            $ch = curl_init($trackUrl);
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_CONNECTTIMEOUT => 1,
                CURLOPT_TIMEOUT => 2,
            ]);
            curl_exec($ch);
            curl_close($ch);
        } else {
            $context = stream_context_create(['http' => ['timeout' => 2]]);
            @file_get_contents($trackUrl, false, $context);
        }
    } catch (Throwable $e) {
        // Never let tracking break the redirect.
    }
}

header('Cache-Control: no-store');
header('Location: ' . $destination, true, 302);
exit;
