package ma.houssam.ebank.service;

import lombok.RequiredArgsConstructor;
import ma.houssam.ebank.dtos.ClientDetailsResponse;
import ma.houssam.ebank.dtos.ClientRequest;
import ma.houssam.ebank.dtos.ClientResponse;
import ma.houssam.ebank.dtos.BankAccountResponse;
import ma.houssam.ebank.entities.Client;
import ma.houssam.ebank.entities.User;
import ma.houssam.ebank.enums.Role;
import ma.houssam.ebank.repository.ClientRepository;
import ma.houssam.ebank.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ClientService {

    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    @Transactional
    public ClientResponse createClient(ClientRequest request) {
        // RG_4: Check if numId is unique
        if (clientRepository.existsByNumId(request.getNumId())) {
            throw new IllegalArgumentException("Le numéro d'identité existe déjà");
        }

        // RG_6: Check if email is unique
        if (clientRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("L'adresse email existe déjà");
        }

        // Create client
        Client client = Client.builder()
                .prenom(request.getPrenom())
                .nom(request.getNom())
                .numId(request.getNumId())
                .dateNaissance(request.getDateNaissance())
                .adresse(request.getAdresse())
                .addressPostal(request.getAddressPostal())
                .email(request.getEmail())
                .build();

        Client savedClient = clientRepository.save(client);

        // Generate login and password
        String login = generateLogin(request.getPrenom(), request.getNom());
        String password = generatePassword();

        // Create user account for client
        User user = User.builder()
                .login(login)
                .password(passwordEncoder.encode(password))
                .role(Role.CLIENT)
                .client(savedClient)
                .build();

        userRepository.save(user);

        // RG_7: Send email with credentials
        emailService.sendCredentials(savedClient.getEmail(), login, password);

        ClientResponse response = mapToResponse(savedClient);
        response.setLogin(login);
        response.setPassword(password);

        return response;
    }

    private String generateLogin(String prenom, String nom) {
        String baseLogin = (prenom.substring(0, 1) + nom).toLowerCase().replaceAll("\\s+", "");
        String login = baseLogin;
        int counter = 1;

        while (userRepository.existsByLogin(login)) {
            login = baseLogin + counter++;
        }

        return login;
    }

    private String generatePassword() {
        return UUID.randomUUID().toString().substring(0, 8);
    }

    public List<ClientResponse> getAllClients() {
        return clientRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(java.util.stream.Collectors.toList());
    }

    public ClientDetailsResponse getClientDetails(Long clientId) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new IllegalArgumentException("Client non trouvé"));

        return ClientDetailsResponse.builder()
                .clientId(client.getClientId())
                .prenom(client.getPrenom())
                .nom(client.getNom())
                .numId(client.getNumId())
                .dateNaissance(client.getDateNaissance())
                .adresse(client.getAdresse())
                .addressPostal(client.getAddressPostal())
                .email(client.getEmail())
                .accounts(client.getBankAccounts().stream()
                        .map(account -> BankAccountResponse.builder()
                                .id(account.getId())
                                .rib(account.getRib())
                                .amount(account.getAmount())
                                .status(account.getStatus())
                                .createdAt(account.getCreatedAt())
                                .build())
                        .collect(java.util.stream.Collectors.toList()))
                .build();
    }

    private ClientResponse mapToResponse(Client client) {
        return ClientResponse.builder()
                .clientId(client.getClientId())
                .prenom(client.getPrenom())
                .nom(client.getNom())
                .numId(client.getNumId())
                .dateNaissance(client.getDateNaissance())
                .adresse(client.getAdresse())
                .addressPostal(client.getAddressPostal())
                .email(client.getEmail())
                .build();
    }
}
