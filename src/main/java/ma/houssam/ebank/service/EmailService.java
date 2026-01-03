package ma.houssam.ebank.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendCredentials(String to, String login, String password) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject("Vos identifiants de connexion - eBank");
            message.setText(String.format(
                    "Bonjour,\n\n" +
                            "Votre compte client a été créé avec succès.\n\n" +
                            "Voici vos identifiants de connexion :\n" +
                            "Login: %s\n" +
                            "Mot de passe: %s\n\n" +
                            "Nous vous recommandons de changer votre mot de passe lors de votre première connexion.\n\n" +
                            "Cordialement,\n" +
                            "L'équipe eBank",
                    login, password
            ));

            mailSender.send(message);
            log.info("Email sent successfully to {}", to);
        } catch (Exception e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
            // Don't throw exception to avoid transaction rollback
        }
    }
}
