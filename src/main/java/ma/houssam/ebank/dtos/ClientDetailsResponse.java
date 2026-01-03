package ma.houssam.ebank.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ClientDetailsResponse {
    private Long clientId;
    private String prenom;
    private String nom;
    private String numId;
    private LocalDate dateNaissance;
    private String adresse;
    private String addressPostal;
    private String email;
    private List<BankAccountResponse> accounts;
}
