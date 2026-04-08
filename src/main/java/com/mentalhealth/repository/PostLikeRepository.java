package com.mentalhealth.repository;

import com.mentalhealth.entity.PostLike;
import com.mentalhealth.entity.Post;
import com.mentalhealth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PostLikeRepository extends JpaRepository<PostLike, Long> {
    boolean existsByUserAndPost(User user, Post post);
}
