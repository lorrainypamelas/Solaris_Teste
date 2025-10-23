package com.puc.solaris.infrastructure.repository;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.puc.solaris.infrastructure.entity.Estado;

@Repository
public interface EstadoRepository extends CrudRepository<Estado, Integer> {
}
