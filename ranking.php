<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "juego";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

$result = $conn->query("SELECT jugador, intentos, fecha FROM puntajes ORDER BY intentos ASC, fecha ASC LIMIT 10");

echo "<h2>🏆 Top 10 Puntajes</h2>";
echo "<table border='1' cellpadding='5'><tr><th>Jugador</th><th>Intentos</th><th>Fecha</th></tr>";
while ($row = $result->fetch_assoc()) {
    echo "<tr><td>".$row["jugador"]."</td><td>".$row["intentos"]."</td><td>".$row["fecha"]."</td></tr>";
}
echo "</table>";

$conn->close();
?>
