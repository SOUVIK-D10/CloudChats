package com.sopvlight.cloudchat_backend.Threads.Repo;

import com.sopvlight.cloudchat_backend.Threads.Entity.DirectMessageThread;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DirectMessageThreadRepo extends JpaRepository<DirectMessageThread, Long> {
    
    @Query(
        """
        SELECT t.id
        FROM DirectMessageThread t
        WHERE (t.userOneId = :u1 AND t.userTwoId = :u2) OR (t.userOneId = :u2 AND t.userTwoId = :u1)
        """
    )
    Optional<Integer> findIdByUserOneIdAndUserTwoId(@Param("u1") Integer userOneId,@Param("u2") Integer userTwoId);

    @Query(
        """
        SELECT t
        FROM DirectMessageThread t
        WHERE t.id=:id AND (t.userOneId = :userId OR t.userTwoId = :userId)
        """
    )
    Optional<DirectMessageThread> findByUserIdAndThreadId(@Param("userId") int userId, @Param("id") Long threadId);

    @Query(
        """
        SELECT t
        FROM DirectMessageThread t
        WHERE t.userOneId = :userId OR t.userTwoId = :userId
        """
    )
    List<DirectMessageThread> findAllMy(@Param("userId") int userId);

    boolean existsByIdAndUserOneIdOrUserTwoId(Long threadId, int userId, int userId2);
    
}
