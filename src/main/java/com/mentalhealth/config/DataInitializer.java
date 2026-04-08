package com.mentalhealth.config;

import com.mentalhealth.entity.User;
import com.mentalhealth.entity.enums.Role;
import com.mentalhealth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Create Admin User if not exists
        if (!userRepository.existsByEmail("admin@gmail.com")) {
            User admin = new User();
            admin.setName("System Admin");
            admin.setEmail("admin@gmail.com");
            admin.setPassword(passwordEncoder.encode("admin@888"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✅ Default Admin created: admin@gmail.com (Password: admin@888)");
        }

        // Create Demo Doctors if they don't exist
        if (!userRepository.existsByEmail("dr.sarah@gmail.com")) {
            User doc1 = new User();
            doc1.setName("Dr. Sarah Johnson");
            doc1.setEmail("dr.sarah@gmail.com");
            doc1.setPassword(passwordEncoder.encode("docpass123"));
            doc1.setRole(Role.DOCTOR);
            userRepository.save(doc1);
            System.out.println("✅ Default Doctor created: dr.sarah@gmail.com");
        }
        
        if (!userRepository.existsByEmail("dr.michael@gmail.com")) {
            User doc2 = new User();
            doc2.setName("Dr. Michael Chen");
            doc2.setEmail("dr.michael@gmail.com");
            doc2.setPassword(passwordEncoder.encode("docpass123"));
            doc2.setRole(Role.DOCTOR);
            userRepository.save(doc2);
            System.out.println("✅ Default Doctor created: dr.michael@gmail.com");
        }
        
        if (!userRepository.existsByEmail("dr.emily@gmail.com")) {
            User doc3 = new User();
            doc3.setName("Dr. Emily Rodriguez");
            doc3.setEmail("dr.emily@gmail.com");
            doc3.setPassword(passwordEncoder.encode("docpass123"));
            doc3.setRole(Role.DOCTOR);
            userRepository.save(doc3);
            System.out.println("✅ Default Doctor created: dr.emily@gmail.com");
        }
    }
}
