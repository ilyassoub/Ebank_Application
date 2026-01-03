package ma.houssam.ebank.service;

import lombok.RequiredArgsConstructor;
import ma.houssam.ebank.dtos.BankAccountRequest;
import ma.houssam.ebank.dtos.BankAccountResponse;
import ma.houssam.ebank.dtos.ClientResponse;
import ma.houssam.ebank.dtos.DashboardResponse;
import ma.houssam.ebank.dtos.OperationResponse;
import ma.houssam.ebank.entities.BankAccount;
import ma.houssam.ebank.entities.Client;
import ma.houssam.ebank.entities.Operation;
import ma.houssam.ebank.enums.AccountStatus;
import ma.houssam.ebank.repository.BankAccountRepository;
import ma.houssam.ebank.repository.ClientRepository;
import ma.houssam.ebank.repository.OperationRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BankAccountService {

    private final BankAccountRepository bankAccountRepository;
    private final ClientRepository clientRepository;
    private final OperationRepository operationRepository;

    @Transactional
    public BankAccountResponse createBankAccount(BankAccountRequest request) {
        // RG_8: Check if client exists
        Client client = clientRepository.findByNumId(request.getNumId())
                .orElseThrow(() -> new IllegalArgumentException("Le numéro d'identité n'existe pas"));

        // RG_9: Validate RIB (basic validation - you can add more complex validation)
        if (!isValidRIB(request.getRib())) {
            throw new IllegalArgumentException("Le RIB n'est pas valide");
        }

        // RG_10: Create account with OPENED status and initial balance
        BankAccount bankAccount = BankAccount.builder()
                .rib(request.getRib())
                .amount(1000.0) // Solde initial de 1000 DH
                .createdAt(LocalDateTime.now())
                .status(AccountStatus.OPENED)
                .client(client)
                .build();

        BankAccount savedAccount = bankAccountRepository.save(bankAccount);

        return mapToResponse(savedAccount);
    }

    public DashboardResponse getDashboard(Long clientId, String rib, int page, int size) {
        BankAccount account;

        if (rib != null && !rib.isEmpty()) {
            account = bankAccountRepository.findByRib(rib)
                    .orElseThrow(() -> new IllegalArgumentException("Compte non trouvé"));

            // Verify account belongs to client
            if (!account.getClient().getClientId().equals(clientId)) {
                throw new IllegalArgumentException("Accès non autorisé à ce compte");
            }
        } else {
            // Get most recently used account
            List<BankAccount> accounts = bankAccountRepository.findByClientIdOrderByLastOperation(clientId);
            if (accounts.isEmpty()) {
                throw new IllegalArgumentException("Aucun compte trouvé");
            }
            account = accounts.get(0);
        }

        // Get paginated operations
        Pageable pageable = PageRequest.of(page, size);
        Page<Operation> operationsPage = operationRepository
                .findByBankAccountIdOrderByDateOperationDesc(account.getId(), pageable);

        List<OperationResponse> operations = operationsPage.getContent().stream()
                .map(this::mapOperationToResponse)
                .collect(Collectors.toList());

        return DashboardResponse.builder()
                .rib(account.getRib())
                .solde(account.getAmount())
                .operations(operations)
                .currentPage(operationsPage.getNumber())
                .totalPages(operationsPage.getTotalPages())
                .totalElements(operationsPage.getTotalElements())
                .build();
    }

    public List<BankAccountResponse> getClientAccounts(Long clientId) {
        List<BankAccount> accounts = bankAccountRepository.findByClientClientId(clientId);
        return accounts.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public BankAccountResponse updateAccountStatus(String rib, AccountStatus newStatus) {
        BankAccount account = bankAccountRepository.findByRib(rib)
                .orElseThrow(() -> new IllegalArgumentException("Compte non trouvé"));

        account.setStatus(newStatus);
        BankAccount updatedAccount = bankAccountRepository.save(account);

        return mapToResponse(updatedAccount);
    }

    public List<BankAccountResponse> getAllAccounts() {
        return bankAccountRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private boolean isValidRIB(String rib) {
        // Basic validation: RIB should be 24 characters for Morocco
        return rib != null && rib.matches("\\d{24}");
    }

    private BankAccountResponse mapToResponse(BankAccount account) {
        return BankAccountResponse.builder()
                .id(account.getId())
                .rib(account.getRib())
                .amount(account.getAmount())
                .createdAt(account.getCreatedAt())
                .status(account.getStatus())
                .client(ClientResponse.builder()
                        .clientId(account.getClient().getClientId())
                        .prenom(account.getClient().getPrenom())
                        .nom(account.getClient().getNom())
                        .numId(account.getClient().getNumId())
                        .email(account.getClient().getEmail())
                        .build())
                .build();
    }

    private OperationResponse mapOperationToResponse(Operation operation) {
        return OperationResponse.builder()
                .id(operation.getId())
                .intitule(operation.getIntitule())
                .montant(operation.getMontant())
                .dateOperation(operation.getDateOperation())
                .type(operation.getType())
                .build();
    }
}
