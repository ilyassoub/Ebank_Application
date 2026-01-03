package ma.houssam.ebank.service;

import lombok.RequiredArgsConstructor;
import ma.houssam.ebank.dtos.TransferRequest;
import ma.houssam.ebank.entities.BankAccount;
import ma.houssam.ebank.entities.Operation;
import ma.houssam.ebank.enums.AccountStatus;
import ma.houssam.ebank.enums.OperationType;
import ma.houssam.ebank.repository.BankAccountRepository;
import ma.houssam.ebank.repository.OperationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class TransferService {

    private final BankAccountRepository bankAccountRepository;
    private final OperationRepository operationRepository;

    @Transactional
    public void executeTransfer(TransferRequest request, Long clientId) {
        // Get source account
        BankAccount sourceAccount = bankAccountRepository.findByRib(request.getRibSource())
                .orElseThrow(() -> new IllegalArgumentException("Compte source non trouvé"));

        // Verify source account belongs to client
        if (!sourceAccount.getClient().getClientId().equals(clientId)) {
            throw new IllegalArgumentException("Vous n'avez pas le droit d'accéder à cette fonctionnalité");
        }

        // RG_11: Check if account is not blocked or closed
        if (sourceAccount.getStatus() == AccountStatus.BLOCKED ||
                sourceAccount.getStatus() == AccountStatus.CLOSED) {
            throw new IllegalArgumentException("Le compte est bloqué ou clôturé");
        }

        // RG_12: Check sufficient balance
        if (sourceAccount.getAmount() < request.getMontant()) {
            throw new IllegalArgumentException("Solde insuffisant");
        }

        // Get destination account
        BankAccount destAccount = bankAccountRepository.findByRib(request.getRibDestination())
                .orElseThrow(() -> new IllegalArgumentException("Compte destinataire non trouvé"));

        // Check if destination account is open
        if (destAccount.getStatus() != AccountStatus.OPENED) {
            throw new IllegalArgumentException("Le compte destinataire n'est pas actif");
        }

        LocalDateTime now = LocalDateTime.now();

        // RG_13: Debit source account
        sourceAccount.setAmount(sourceAccount.getAmount() - request.getMontant());
        bankAccountRepository.save(sourceAccount);

        // RG_15: Create debit operation
        Operation debitOperation = Operation.builder()
                .intitule("Virement vers " + destAccount.getClient().getNom() + " - " + request.getMotif())
                .montant(request.getMontant())
                .dateOperation(now)
                .type(OperationType.DEBIT)
                .bankAccount(sourceAccount)
                .build();
        operationRepository.save(debitOperation);

        // RG_14: Credit destination account
        destAccount.setAmount(destAccount.getAmount() + request.getMontant());
        bankAccountRepository.save(destAccount);

        // RG_15: Create credit operation
        Operation creditOperation = Operation.builder()
                .intitule("Virement en votre faveur de " + sourceAccount.getClient().getNom() + " - " + request.getMotif())
                .montant(request.getMontant())
                .dateOperation(now)
                .type(OperationType.CREDIT)
                .bankAccount(destAccount)
                .build();
        operationRepository.save(creditOperation);
    }
}
