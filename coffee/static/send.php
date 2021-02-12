<?php

// echo var_dump($_POST);
// var_dump($_POST);
$name = $_POST['name'];
$phone = $_POST['phone'];
$name = $_POST['name'];
$phone = $_POST['phone'];
$name = htmlspecialchars($name);
$phone = htmlspecialchars($phone);
$name = urldecode($name);
$phone = urldecode($phone);
$name = trim($name);
$phone = trim($phone);

$message = "";
$mail = "";
if (isset($_POST['message'])) {
  if (!empty($_POST['message'])){
	$message = $_POST['message'];
	$message = htmlspecialchars($message);
	$message = urldecode($message);
	$message = trim($message);
  }
}
if (isset($_POST['mail'])) {
  if (!empty($_POST['mail'])){
	$mail = $_POST['mail'];
	$mail = htmlspecialchars($mail);
	$mail = urldecode($mail);
	$mail = trim($mail);
  }
}

if (mail("example@mail.ru", "Заявка с сайта", "Имя:".$name.". Телефон: ".$phone.". E-mail: ".$mail.". Сообщение: ".$message ,"From: example2@mail.ru \r\n"))
 {     echo "сообщение успешно отправлено";
} else {
    echo "при отправке сообщения возникли ошибки";
}?>