<?php
// --------------------------------------------------------------------------
// Kontaktformular-Handler – Neher Schweiz
// Ziel:  info@rutschmann.swiss
// BCC:   info@nxtlvl.ch
// --------------------------------------------------------------------------

declare(strict_types=1);

$redirectBase = '/kontakt/';

function redirect(string $status): void {
    global $redirectBase;
    header('Location: ' . $redirectBase . '?status=' . $status, true, 303);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Method Not Allowed');
}

// Honeypot – wenn gefüllt, still verwerfen (Bot).
if (!empty($_POST['website'] ?? '')) {
    redirect('sent');
}

$name    = trim((string)($_POST['name']    ?? ''));
$email   = trim((string)($_POST['email']   ?? ''));
$phone   = trim((string)($_POST['phone']   ?? ''));
$subject = trim((string)($_POST['subject'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
$privacy = isset($_POST['privacy']);

if ($name === '' || $email === '' || $subject === '' || $message === '' || !$privacy) {
    redirect('missing');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    redirect('invalid');
}

// Schutz vor Header-Injection: keine Zeilenumbrüche in Feldern für Header erlauben.
foreach ([$name, $email, $phone, $subject] as $value) {
    if (preg_match('/[\r\n]/', $value)) {
        redirect('invalid');
    }
}

$subjectLabels = [
    'beratung'    => 'Produktberatung',
    'angebot'     => 'Angebot anfordern',
    'reklamation' => 'Reklamation',
    'montage'     => 'Montagefrage',
    'sonstiges'   => 'Sonstiges',
];
$subjectLabel = $subjectLabels[$subject] ?? 'Sonstiges';

$to      = 'info@rutschmann.swiss';
$bcc     = 'info@nxtlvl.ch';
$from    = 'noreply@neher-schweiz.ch';
$mailSubject = '[Neher Schweiz] Kontaktanfrage: ' . $subjectLabel;

$body  = "Neue Kontaktanfrage über neher-schweiz.ch\n";
$body .= "----------------------------------------\n\n";
$body .= "Name:     $name\n";
$body .= "E-Mail:   $email\n";
$body .= "Telefon:  " . ($phone !== '' ? $phone : '-') . "\n";
$body .= "Betreff:  $subjectLabel\n\n";
$body .= "Nachricht:\n$message\n\n";
$body .= "----------------------------------------\n";
$body .= 'Absender-IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unbekannt') . "\n";
$body .= 'Zeitpunkt:   ' . date('c') . "\n";

$headers   = [];
$headers[] = 'From: Neher Schweiz Website <' . $from . '>';
$headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';
$headers[] = 'Bcc: ' . $bcc;
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'X-Mailer: PHP/' . phpversion();

$ok = mail($to, '=?UTF-8?B?' . base64_encode($mailSubject) . '?=', $body, implode("\r\n", $headers));

redirect($ok ? 'sent' : 'error');
