<?php

$conn = mysqli_connect("localhost", "root", "", "contactinfo_db");

if (!$conn) {
  die("Connection failed");
}

$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

$sql = "INSERT INTO contact (name, email, message)
VALUES ('$name', '$email', '$message')";

if (mysqli_query($conn, $sql)) {
  echo "Data inserted successfully!";
} else {
  echo "Error: " . mysqli_error($conn);
}

?>