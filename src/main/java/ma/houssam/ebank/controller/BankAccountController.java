package ma.houssam.ebank.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.houssam.ebank.dtos.AccountStatusRequest;
import ma.houssam.ebank.dtos.BankAccountRequest;
import ma.houssam.ebank.dtos.BankAccountResponse;
import ma.houssam.ebank.dtos.DashboardResponse;
import ma.houssam.ebank.entities.User;
import ma.houssam.ebank.service.BankAccountService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
@RequiredArgsConstructor
public class BankAccountController {

    private final BankAccountService bankAccountService;

    @PostMapping
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<BankAccountResponse> createAccount(@Valid @RequestBody BankAccountRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(bankAccountService.createBankAccount(request));
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<DashboardResponse> getDashboard(
            @RequestParam(required = false) String rib,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        Long clientId = user.getClient().getClientId();
        return ResponseEntity.ok(bankAccountService.getDashboard(clientId, rib, page, size));
    }

    @GetMapping("/my-accounts")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<List<BankAccountResponse>> getMyAccounts(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        Long clientId = user.getClient().getClientId();
        return ResponseEntity.ok(bankAccountService.getClientAccounts(clientId));
    }

    @GetMapping
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<List<BankAccountResponse>> getAllAccounts() {
        return ResponseEntity.ok(bankAccountService.getAllAccounts());
    }

    @PutMapping("/status")
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<BankAccountResponse> updateAccountStatus(@Valid @RequestBody AccountStatusRequest request) {
        return ResponseEntity.ok(bankAccountService.updateAccountStatus(request.getRib(), request.getStatus()));
    }
}
