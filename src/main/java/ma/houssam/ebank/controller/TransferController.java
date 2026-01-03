package ma.houssam.ebank.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.houssam.ebank.dtos.TransferRequest;
import ma.houssam.ebank.entities.User;
import ma.houssam.ebank.service.TransferService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transfers")
@RequiredArgsConstructor
public class TransferController {

    private final TransferService transferService;

    @PostMapping
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<String> executeTransfer(
            @Valid @RequestBody TransferRequest request,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        Long clientId = user.getClient().getClientId();
        transferService.executeTransfer(request, clientId);
        return ResponseEntity.ok("Virement effectué avec succès");
    }
}
