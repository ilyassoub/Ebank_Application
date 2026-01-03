package ma.houssam.ebank.repository;

import ma.houssam.ebank.entities.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {
    Optional<Client> findByNumId(String numId);
    boolean existsByNumId(String numId);
    boolean existsByEmail(String email);
}
