package com.puc.solaris.infrastructure.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Entity
@Table(name = "estado")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Estado implements Serializable {

    @Id
    @Column(name = "id_ibge")
    private Integer idIbge;

    @Column(name = "sigla", length = 2, unique = true, nullable = false)
    private String sigla;

    @Column(name = "nome", length = 60, nullable = false)
    private String nome;

    @Column(name = "regiao", length = 15, nullable = false)
    private String regiao;
}
