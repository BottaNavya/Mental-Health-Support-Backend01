package com.mentalhealth.repository;

import com.mentalhealth.entity.Session;
import com.mentalhealth.entity.User;
import com.mentalhealth.entity.enums.SessionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface SessionRepository extends JpaRepository<Session, Long> {
    List<Session> findByUser(User user);
    boolean existsByDateAndTimeAndStatus(LocalDate date, LocalTime time, SessionStatus status);
}
