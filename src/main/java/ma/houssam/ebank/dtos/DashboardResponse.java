package ma.houssam.ebank.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DashboardResponse {
    private String rib;
    private Double solde;
    private List<OperationResponse> operations;
    private int currentPage;
    private int totalPages;
    private long totalElements;
}
