package ma.houssam.ebank.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long clientId;

    @NotBlank
    @Size(min = 3, max = 50)
    private String prenom;

    @NotBlank
    @Size(min = 3, max = 50)
    private String nom;

    @NotBlank
    @Column(unique = true, nullable = false)
    private String numId;

    @NotNull
    private LocalDate dateNaissance;

    @NotBlank
    private String adresse;

    @NotBlank
    private String addressPostal;

    @Email
    @NotBlank
    @Column(unique = true, nullable = false)
    private String email;

    @OneToMany(mappedBy = "client", fetch = FetchType.LAZY)
    private List<BankAccount> bankAccounts = new ArrayList<>();

    @OneToOne(mappedBy = "client")
    private User user;
}
