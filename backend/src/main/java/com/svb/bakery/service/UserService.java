
package com.svb.bakery.service;

import com.svb.bakery.dto.AuthResponse;
import com.svb.bakery.dto.RegisterRequest;
import com.svb.bakery.dto.LoginRequest;
import com.svb.bakery.entity.Role;
import com.svb.bakery.entity.User;
import com.svb.bakery.repository.UserRepository;
import com.svb.bakery.exception.EmailAlreadyExistsException;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final JwtService jwtService;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {

        // 1. Check whether email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException(
                    "Email already registered"
            );
        }

        // 2. Create new user
        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());

        // 3. Hash the password
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        // 4. Assign CUSTOMER role
        user.setRole(Role.CUSTOMER);

        // 5. Save user in database
        User savedUser = userRepository.save(user);

        // 6. Return response without password
        return new AuthResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole().name(),
                "Registration successful"
        );
    }

    public AuthResponse login(LoginRequest request) {

        // 1. Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid email or password"
                        )
                );

        // 2. Check whether user is active
        if (!user.isActive()) {
            throw new RuntimeException("Account is inactive");
        }

        // 3. Verify password
        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException(
                    "Invalid email or password"
            );
        }

        // 4. Generate JWT token
        String token = jwtService.generateToken(user.getEmail());

        // 5. Return user details and token
        return new AuthResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name(),
                "Login successful",
                token
        );
    }
}
