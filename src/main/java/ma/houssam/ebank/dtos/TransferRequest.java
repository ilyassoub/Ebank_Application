package ma.houssam.ebank.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TransferRequest {
    @NotBlank
    private String ribSource;

    @NotBlank
    private String ribDestination;

    @NotNull
    @Positive
    private Double montant;

    @NotBlank
    private String motif;
}
