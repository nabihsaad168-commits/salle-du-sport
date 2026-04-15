<?php
/**
 * IRON FIST GYM — contact.php
 * Traitement du formulaire de contact
 * Configurez $to avec votre adresse email réelle
 */

header('Content-Type: text/html; charset=UTF-8');

// ---- Configuration ----
$to         = 'contact@ironfistgym.ma'; // ← Votre email
$site_name  = 'Iron Fist Gym';

// ---- Sécurité : vérification de la méthode ----
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

// ---- Sanitization des données ----
function sanitize(string $value): string {
    return htmlspecialchars(trim(strip_tags($value)), ENT_QUOTES, 'UTF-8');
}

$prenom     = sanitize($_POST['prenom']     ?? '');
$nom        = sanitize($_POST['nom']        ?? '');
$email      = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$telephone  = sanitize($_POST['telephone']  ?? '');
$discipline = sanitize($_POST['discipline'] ?? '');
$message    = sanitize($_POST['message']    ?? '');

// ---- Validation ----
$errors = [];

if (empty($prenom) || empty($nom)) {
    $errors[] = 'Veuillez renseigner votre prénom et nom.';
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Adresse email invalide.';
}

if (empty($message)) {
    $errors[] = 'Le message est obligatoire.';
}

// ---- Protection anti-spam simple (honeypot) ----
if (!empty($_POST['website'] ?? '')) {
    // Champ caché rempli = bot
    header('Location: index.html#contact');
    exit;
}

// ---- Si erreurs, redirection avec message ----
if (!empty($errors)) {
    $errorStr = urlencode(implode(' | ', $errors));
    header("Location: index.html#contact?error=$errorStr");
    exit;
}

// ---- Construction du mail ----
$subject = "[$site_name] Nouvelle demande de $prenom $nom";

$body  = "Bonjour,\n\n";
$body .= "Vous avez reçu une nouvelle demande de contact via le site $site_name.\n\n";
$body .= str_repeat('─', 50) . "\n";
$body .= "NOM       : $prenom $nom\n";
$body .= "EMAIL     : $email\n";
$body .= "TÉLÉPHONE : " . ($telephone ?: 'Non renseigné') . "\n";
$body .= "DISCIPLINE: " . ($discipline ?: 'Non spécifiée') . "\n";
$body .= str_repeat('─', 50) . "\n\n";
$body .= "MESSAGE :\n$message\n\n";
$body .= str_repeat('─', 50) . "\n";
$body .= "Envoyé le " . date('d/m/Y à H:i') . " depuis le site $site_name.\n";

$headers  = "From: noreply@ironfistgym.ma\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// ---- Envoi du mail ----
$sent = mail($to, $subject, $body, $headers);

// ---- Mail de confirmation au client ----
if ($sent) {
    $confirmSubject = "[$site_name] Confirmation de votre demande";
    $confirmBody  = "Bonjour $prenom,\n\n";
    $confirmBody .= "Merci pour votre message ! Nous l'avons bien reçu.\n\n";
    $confirmBody .= "Un membre de notre équipe vous contactera dans les 24 heures.\n\n";
    $confirmBody .= "À très bientôt sur les tatamis,\n";
    $confirmBody .= "L'équipe $site_name\n\n";
    $confirmBody .= "─────────────────────────────────────\n";
    $confirmBody .= "📍 12 Rue des Champions, Maarif, Casablanca\n";
    $confirmBody .= "📞 +212 522 000 000\n";
    $confirmBody .= "─────────────────────────────────────\n";

    mail($email, $confirmSubject, $confirmBody, $headers);
}

// ---- Redirection vers la page de résultat ----
if ($sent) {
    header('Location: index.html#contact?success=1');
} else {
    header('Location: index.html#contact?error=' . urlencode('Erreur lors de l\'envoi. Veuillez réessayer.'));
}
exit;
?>
