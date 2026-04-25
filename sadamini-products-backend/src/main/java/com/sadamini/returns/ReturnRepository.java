package com.sadamini.returns;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ReturnRepository extends JpaRepository<ReturnRequestEntity, String> {}
