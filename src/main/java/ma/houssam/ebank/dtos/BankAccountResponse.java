package ma.houssam.ebank.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import ma.houssam.ebank.enums.AccountStatus;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BankAccountResponse {
    private Long id;
    private String rib;
    private Double amount;
    private LocalDateTime createdAt;
    private AccountStatus status;
    private ClientResponse client;
}
