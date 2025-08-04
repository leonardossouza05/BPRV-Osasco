
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $nome = $_POST["nome"];
  $email = $_POST["email"];
  $mensagem = $_POST["mensagem"];
  $destino = "contato@bprv.sp.gov.br";
  $assunto = "Mensagem do site BPRv";
  $corpo = "Nome: $nome\nEmail: $email\nMensagem:\n$mensagem";
  mail($destino, $assunto, $corpo);
  echo "Mensagem enviada com sucesso!";
}
?>
