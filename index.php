<?php
    header("Content-Type: application/json");
    header("Access-Control-Allow-Origin: *");
    header('Access-Control-Allow-Headers: *');

    require "Controller/game_controller.php";
    require "../connection.php";
    use Controllers\gameController;
    use Connection\connection;
    


    $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $uri = explode( '/', $uri );

    $requestMethod = $_SERVER["REQUEST_METHOD"];

    // pass the request method and user ID to the PersonController 
    // and process the HTTP request:

    $db = new connection();
    $data = json_decode(file_get_contents("php://input"), true);


    $controller =new gameController($db->getConnection(),$data);
    $users_data = $controller->processRequest();

    echo $users_data;

?>




