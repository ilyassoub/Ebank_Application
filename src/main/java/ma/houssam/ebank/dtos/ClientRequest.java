package ma.houssam.ebank.dtos;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ClientRequest {
    @NotBlank
    private String prenom;

    @NotBlank
    private String nom;

    @NotBlank
    private String numId;

    @NotNull
    private LocalDate dateNaissance;

    @NotBlank
    private String adresse;

    @NotBlank
    private String addressPostal;

    @Email
    @NotBlank
    private String email;
}
