package ma.houssam.ebank.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import ma.houssam.ebank.enums.OperationType;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OperationResponse {
    private Long id;
    private String intitule;
    private Double montant;
    private LocalDateTime dateOperation;
    private OperationType type;
}
