package ma.houssam.ebank.service;

import lombok.RequiredArgsConstructor;
import ma.houssam.ebank.dtos.OperationResponse;
import ma.houssam.ebank.entities.BankAccount;
import ma.houssam.ebank.entities.Operation;
import ma.houssam.ebank.repository.BankAccountRepository;
import ma.houssam.ebank.repository.OperationRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OperationService {

    private final OperationRepository operationRepository;
    private final BankAccountRepository bankAccountRepository;

    public Page<OperationResponse> getOperationsByAccount(String rib, int page, int size) {
        BankAccount account = bankAccountRepository.findByRib(rib)
                .orElseThrow(() -> new IllegalArgumentException("Compte non trouvé"));

        Pageable pageable = PageRequest.of(page, size);
        Page<Operation> operations = operationRepository
                .findByBankAccountIdOrderByDateOperationDesc(account.getId(), pageable);

        return operations.map(this::mapToResponse);
    }

    private OperationResponse mapToResponse(Operation operation) {
        return OperationResponse.builder()
                .id(operation.getId())
                .intitule(operation.getIntitule())
                .montant(operation.getMontant())
                .dateOperation(operation.getDateOperation())
                .type(operation.getType())
                .build();
    }
}
