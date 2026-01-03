package ma.houssam.ebank;

import ma.houssam.ebank.entities.Client;
import ma.houssam.ebank.entities.User;
import ma.houssam.ebank.repository.ClientRepository;
import ma.houssam.ebank.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import ma.houssam.ebank.enums.Role;

import java.time.LocalDate;

@SpringBootApplication
public class EBankApplication {

    public static void main(String[] args) {
        SpringApplication.run(EBankApplication.class, args);
    }

    @Bean
    CommandLineRunner run(UserRepository userRepository, ClientRepository clientRepository) {
        return args -> {
            PasswordEncoder encoder = new BCryptPasswordEncoder();

            // Vérifier si l'utilisateur existe déjà pour éviter les doublons
//            if (userRepository.findByLogin("houssam").isEmpty()) {
//
//                // Création du client
//                Client client = Client.builder()
//                        .prenom("Houssam")
//                        .nom("El Ghazali")
//                        .numId("AB123456")
//                        .dateNaissance(LocalDate.of(1995, 1, 15))
//                        .adresse("123 rue principale")
//                        .addressPostal("10000")
//                        .email("houssam@test.com")
//                        .build();
//                clientRepository.save(client);
//
//                // Création de l'utilisateur lié au client
//                User user = User.builder()
//                        .login("houssam")
//                        .password(encoder.encode("123456")) // mot de passe encodé
//                        .role(Role.AGENT_GUICHET) // ou Role.USER selon ton enum
//                        .client(client)
//                        .build();
//                userRepository.save(user);
//
//                System.out.println("Utilisateur de test créé !");
//            } else {
//                System.out.println("Utilisateur 'houssam' déjà existant !");
//            }

//            Client client3 = Client.builder()
//                    .prenom("Cris")
//                    .nom("Wong")
//                    .numId("ID9900")
//                    .dateNaissance(LocalDate.of(1995, 5, 15))
//                    .adresse("hay tatak")
//                    .addressPostal("20030 Rabat")
//                    .email("cris@email.com")
//                    .build();
//            clientRepository.save(client3);
//
//            User user2 = User.builder()
//                    .login("cris")
//                    .password(encoder.encode("cris123"))  // Toujours encoder le mot de passe !
//                    .role(Role.CLIENT)
//                    .client(client3)
//                    .build();
//            userRepository.save(user2);
//
//            System.out.println("Utilisateur ada créé avec succès !");
        };
    }

}
