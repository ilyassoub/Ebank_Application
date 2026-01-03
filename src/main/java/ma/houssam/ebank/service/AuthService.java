package ma.houssam.ebank.service;

import lombok.RequiredArgsConstructor;
import ma.houssam.ebank.dtos.AuthRequest;
import ma.houssam.ebank.dtos.AuthResponse;
import ma.houssam.ebank.dtos.ChangePasswordRequest;
import ma.houssam.ebank.entities.User;
import ma.houssam.ebank.repository.UserRepository;
import ma.houssam.ebank.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse authenticate(AuthRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getLogin(), request.getPassword())
            );
        } catch (BadCredentialsException e) {
            throw new BadCredentialsException("Login ou mot de passe erronés");
        }

        User user = userRepository.findByLogin(request.getLogin())
                .orElseThrow(() -> new UsernameNotFoundException("Login ou mot de passe erronés"));

        String jwtToken = jwtService.generateToken(user);

        return AuthResponse.builder()
                .token(jwtToken)
                .role(user.getRole().name())
                .login(user.getLogin())
                .clientId(user.getClient() != null ? user.getClient().getClientId() : null)
                .build();
    }

    public void changePassword(String login, ChangePasswordRequest request) {
        User user = userRepository.findByLogin(login)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
            throw new BadCredentialsException("Ancien mot de passe incorrect");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }
}
