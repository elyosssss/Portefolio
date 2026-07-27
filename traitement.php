<?php
// On vérifie que le formulaire a bien été soumis
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // 1. Récupération et sécurisation des données
    $nom = htmlspecialchars(trim($_POST['Nom']));
    $email = filter_var(trim($_POST['Email']), FILTER_SANITIZE_EMAIL);
    $message = htmlspecialchars(trim($_POST['Message']));

    // 2. Configuration de l'email
    $destinataire = "emechri.ledantec@gmail.com"; // Remplacer par ton VRAI mail
    $sujet = "Nouveau message depuis ton Portfolio (par $nom)";

    // 3. Construction du corps du message
    $contenu = "Tu as reçu un nouveau message depuis ton site web.\n\n";
    $contenu .= "Nom complet : $nom\n";
    $contenu .= "Email de contact : $email\n\n";
    $contenu .= "Message :\n$message\n";

    // 4. En-têtes de l'email (pour pouvoir faire "Répondre" directement)
    $headers = "From: no-reply@ltloclq.fr\r\n"; // Remplace par ton nom de domaine
    $headers .= "Reply-To: $email\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();

    // 5. Envoi de l'email via la fonction mail() d'OVH
    if (mail($destinataire, $sujet, $contenu, $headers)) {
        // Succès : on affiche un message et on redirige vers l'accueil après 3 secondes
        echo "<h2>Message envoyé avec succès !</h2>";
        echo "<p>Merci $nom, je vous réponds très vite.</p>";
        header("refresh:3;url=accueil.html");
    } else {
        // Échec de la fonction mail()
        echo "<h2>Oups...</h2>";
        echo "<p>Une erreur est survenue côté serveur. Veuillez réessayer plus tard.</p>";
        header("refresh:4;url=contact.html");
    }
} else {
    // Si quelqu'un accède à la page sans passer par le formulaire
    echo "Accès non autorisé.";
}
?>