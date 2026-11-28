package com.sopvlight.cloudchat_backend.Threads.Repo;

import com.sopvlight.cloudchat_backend.Threads.Entity.Thread;
import org.springframework.data.repository.query.Param;
import jakarta.transaction.Transactional;

import java.util.List;
import java.util.Optional;

// import org.hibernate.annotations.Changelog.ModifiedEntities;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
// import org.springframework.stereotype.Repository;

// @Repository
public interface ThreadRepo extends JpaRepository<Thread, Long> {

    

}
