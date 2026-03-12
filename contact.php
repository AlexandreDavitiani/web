<?php

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    exit('Access denied');
}

// Honeypot
if (!empty($_POST['website'])) {
    exit('Spam detected');
}

// Получаем данные
$name    = trim($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

// Проверка на пустые поля
if ($name === '' || $email === '' || $message === '') {
    exit('Fill in all fields');
}

// Проверка email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    exit('Invalid email');
}

// Проверка времени (анти-бот)
$formTime = (int)($_POST['form_time'] ?? 0);
if ($formTime && time() - $formTime < 3) {
    exit('Too fast – spam');
}

// Ограничение по IP (1 запрос в 60 сек)
$ip = $_SERVER['REMOTE_ADDR'];
$limitFile = __DIR__ . '/spam_' . md5($ip);
if (file_exists($limitFile) && time() - filemtime($limitFile) < 60) {
    exit('Too many requests');
}
file_put_contents($limitFile, time());

// Отправка письма
$to = 'твоя_почта@gmail.com'; // сюда придет письмо
$subject = 'New message from website';
$body = "Name: $name\nEmail: $email\n\nMessage:\n$message";

// Заголовки
$headers  = "From: Website <no-reply@proservice.ge>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8";

// Отправка
if (mail($to, $subject, $body, $headers)) {
    echo 'OK';
} else {
    echo 'Sending failed';
}
?>
