package ma.houssam.ebank.controller;

import lombok.RequiredArgsConstructor;
import ma.houssam.ebank.dtos.OperationResponse;
import ma.houssam.ebank.service.OperationService;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/operations")
@RequiredArgsConstructor
public class OperationController {

    private final OperationService operationService;

    @GetMapping("/account/{rib}")
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ResponseEntity<Page<OperationResponse>> getAccountOperations(
            @PathVariable String rib,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(operationService.getOperationsByAccount(rib, page, size));
    }
}
