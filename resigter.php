<?php
include "db.php";

if(isset($_POST['name'])){
    $name   = mysqli_real_escape_string($conn, $_POST['name']);
    $number = mysqli_real_escape_string($conn, $_POST['number']);
    $email  = mysqli_real_escape_string($conn, $_POST['email']);
    $pass   = password_hash($_POST['password'], PASSWORD_DEFAULT);

    $check = mysqli_query($conn, "SELECT id FROM users WHERE email='$email'");
    if(mysqli_num_rows($check) > 0){
        echo "Email already registered";
        exit;
    }

    $sql = "INSERT INTO users(name,number,email,password) VALUES('$name','$number','$email','$pass')";
    if(mysqli_query($conn, $sql)){
        header("Location: login.html");
    } else {
        echo "Registration failed";
    }
}
?>
