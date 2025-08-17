<?php
header("Content-Type: application/json");
require_once '../config/Database.php';
require_once '../models/Product.php';

$database = new Database();
$db = $database->connect();

$product = new Product($db);

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $product->read();
        $num = $stmt->rowCount();
        
        if ($num > 0) {
            $products_arr = array();
            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                array_push($products_arr, $row);
            }
            echo json_encode($products_arr);
        } else {
            echo json_encode(array('message' => 'No Products Found'));
        }
        break;
    case 'POST':
        // Sécurisation des inputs
        $data = json_decode(file_get_contents("php://input"), true);
        $product->name = htmlspecialchars(strip_tags($data['name']));
        $product->price = htmlspecialchars(strip_tags($data['price']));
        $product->description = htmlspecialchars(strip_tags($data['description']));
        
        if ($product->create()) {
            echo json_encode(array('message' => 'Product Created'));
        } else {
            echo json_encode(array('message' => 'Product Not Created'));
        }
        break;
}
?>
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require '../includes/Database.php';

$data = json_decode(file_get_contents("php://input"), true);

// Validation et sécurisation
$name = htmlspecialchars($data['name']);
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$message = htmlspecialchars($data['message']);

// Insertion en base
$db = new Database();
$conn = $db->connect();

$query = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
$stmt = $conn->prepare($query);
$success = $stmt->execute([$name, $email, $message]);

echo json_encode([
  'success' => $success,
  'message' => $success ? 'Message envoyé!' : 'Erreur lors de l\'envoi'
]);
?>
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require '../includes/Database.php';

$db = new Database();
$conn = $db->connect();

$query = "SELECT * FROM produits";
$stmt = $conn->prepare($query);
$stmt->execute();

$products = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($products);
?>
$hashedPassword = password_hash($password, PASSWORD_BCRYPT);
header("Access-Control-Allow-Origin: http://votredomaine.com");
   $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
   $stmt->execute([$email]);
   