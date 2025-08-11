<?php
$servername = "localhost"; 
$username = "root";
$password = "";
$dbname = "juego";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

$jugador = $_POST['jugador'];
$intentos = $_POST['intentos'];

$sql = "INSERT INTO puntajes (jugador, intentos) VALUES ('$jugador', $intentos)";
if ($conn->query($sql) === TRUE) {
    echo "OK";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>
