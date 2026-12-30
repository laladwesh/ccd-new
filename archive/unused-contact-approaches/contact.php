<?php
// Receives the CCD website's contact form (POST, application/x-www-form-urlencoded
// or multipart/form-data) and sends it to the Placement team by email, using the
// server's own configured mail transport (PHP mail()). No credentials are ever
// sent to or stored in the browser — this file only runs on the server.

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

// Only ever accept POST from this site's own pages.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

const RECIPIENT = 'placement@iitg.ac.in';

// Strip anything that could be used for header injection (CRLF) and trim.
function clean_field(string $value): string {
    $value = str_replace(["\r", "\n"], '', $value);
    return trim($value);
}

$fields = [
    'company_name' => 'Company Name',
    'name' => 'Your Name',
    'designation' => 'Your Designation',
    'phone' => 'Your Phone Number',
    'email' => 'Your Email',
    'message' => 'Message',
];

$values = [];
foreach ($fields as $key => $label) {
    $raw = $_POST[$key] ?? '';
    $values[$key] = $key === 'message'
        ? trim(str_replace("\r\n", "\n", (string) $raw))
        : clean_field((string) $raw);
}

// Required-field check, mirroring the form's own `required` attributes.
foreach (['company_name', 'name', 'designation', 'phone', 'email', 'message'] as $required) {
    if ($values[$required] === '') {
        http_response_code(422);
        echo json_encode(['ok' => false, 'error' => 'Please fill in all fields.']);
        exit;
    }
}

$replyToEmail = filter_var($values['email'], FILTER_VALIDATE_EMAIL);
if ($replyToEmail === false) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

$subject = 'Mail from CCD Website contact form — ' . $values['company_name'];

// A plain-text fallback body (for mail clients/relays that strip HTML).
$plainBody = '';
foreach ($fields as $key => $label) {
    $plainBody .= $label . ': ' . $values[$key] . "\n";
}

// A branded HTML version — same navy/bronze palette as the site itself —
// so the notification email reads like it came from CCD, not a generic form tool.
function e(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

$rows = '';
foreach ($fields as $key => $label) {
    $value = $key === 'message' ? nl2br(e($values[$key])) : e($values[$key]);
    $rows .= '
        <tr>
          <td style="padding:16px 32px;border-top:1px solid #dcd6cc;">
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#1b1f27;">' . e($label) . '</div>
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#5e6573;margin-top:4px;">' . $value . '</div>
          </td>
        </tr>';
}

$htmlBody = '<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f5f1ea;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;">
      <tr>
        <td style="background:#16233a;padding:32px;text-align:center;">
          <div style="color:#ffffff;font-size:20px;font-weight:700;">Mail from CCD Website contact form</div>
          <div style="margin-top:8px;">
            <a href="https://iitg.ac.in/ccd" style="color:#9a7440;font-size:14px;text-decoration:none;">iitg.ac.in/ccd</a>
          </div>
        </td>
      </tr>' . $rows . '
    </table>
  </body>
</html>';

// From stays on this server's own domain (required by most mail transports to avoid
// being rejected as spoofed); the submitter's real address goes in Reply-To instead,
// so replying to the notification email reaches them directly.
$boundary = md5((string) microtime());
$headers = [
    'From: CCD Website <no-reply@iitg.ac.in>',
    'Reply-To: ' . $values['name'] . ' <' . $replyToEmail . '>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
];

$body = "--$boundary\r\n"
    . "Content-Type: text/plain; charset=utf-8\r\n\r\n"
    . $plainBody . "\r\n"
    . "--$boundary\r\n"
    . "Content-Type: text/html; charset=utf-8\r\n\r\n"
    . $htmlBody . "\r\n"
    . "--$boundary--";

$sent = mail(RECIPIENT, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'The message could not be sent. Please try again later.']);
}
