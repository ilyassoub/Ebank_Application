package ma.houssam.ebank.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import ma.houssam.ebank.enums.AccountStatus;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AccountStatusRequest {
    private String rib;
    private AccountStatus status;
}
