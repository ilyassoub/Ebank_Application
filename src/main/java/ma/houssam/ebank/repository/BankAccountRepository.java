package ma.houssam.ebank.repository;

import ma.houssam.ebank.entities.BankAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BankAccountRepository extends JpaRepository<BankAccount, Long> {
    Optional<BankAccount> findByRib(String rib);
    List<BankAccount> findByClientClientId(Long clientId);

    @Query("SELECT ba FROM BankAccount ba WHERE ba.client.clientId = :clientId ORDER BY " +
            "(SELECT MAX(o.dateOperation) FROM Operation o WHERE o.bankAccount = ba) DESC NULLS LAST")
    List<BankAccount> findByClientIdOrderByLastOperation(Long clientId);
}
