<?php
declare(strict_types=1);

// Allow requests from your frontend (update '*' to your domain in production, e.g. 'https://codenationz.com')
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Content-Type: application/json; charset=utf-8');

// Handle CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed.']);
    exit;
}

// Parse JSON body
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput ?: '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON payload.']);
    exit;
}

// Extract and sanitize inputs
$refId       = trim((string)($data['refId'] ?? ('CNZ-' . random_int(100000, 999999))));
$name        = trim((string)($data['name'] ?? ''));
$email       = trim((string)($data['email'] ?? ''));
$projectType = trim((string)($data['projectType'] ?? 'General Inquiry'));
$budget      = trim((string)($data['budget'] ?? 'Not specified'));
$message     = trim((string)($data['message'] ?? ''));

// Server-side validation
if (mb_strlen($name) < 2) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Name must be at least 2 characters.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Please provide a valid email address.']);
    exit;
}

if (mb_strlen($message) < 10) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Message must be at least 10 characters.']);
    exit;
}

// Prevent email header injection
$safeName  = str_replace(["\r", "\n"], '', $name);
$safeEmail = str_replace(["\r", "\n"], '', $email);
$safeType  = str_replace(["\r", "\n"], '', $projectType);

$to      = 'codenationztech@gmail.com';
$subject = "[{$refId}] New Project Inquiry: {$safeType}";

$body = "New Project Inquiry from CodeNationz Portfolio\n"
      . "============================================\n"
      . "Reference ID: {$refId}\n"
      . "Name:         {$safeName}\n"
      . "Email:        {$safeEmail}\n"
      . "Project Type: {$safeType}\n"
      . "Budget:       {$budget}\n\n"
      . "Message:\n{$message}\n";

$headers = [
    'From: CodeNationz Portfolio <noreply@codenationz.com>',
    "Reply-To: {$safeName} <{$safeEmail}>",
    'X-Mailer: PHP/' . phpversion(),
    'Content-Type: text/plain; charset=UTF-8',
];

// Send email (Note: on local XAMPP, configure sendmail/SMTP in php.ini, or use PHPMailer on live hosting)
$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error'   => 'Server could not send email. Check PHP mail/SMTP configuration.',
    ]);
    exit;
}

http_response_code(200);
echo json_encode([
    'success' => true,
    'refId'   => $refId,
    'message' => 'Inquiry delivered successfully.',
]);
