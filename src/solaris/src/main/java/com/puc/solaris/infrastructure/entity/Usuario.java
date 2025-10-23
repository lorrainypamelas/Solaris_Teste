package com.puc.solaris.infrastructure.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.io.Serializable;
import java.time.LocalDateTime;

@Entity
@Table(name = "usuario")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Usuario implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nome", length = 120)
    private String nome;

    @Column(name = "senha_hash", length = 255, nullable = false)
    private String senha;

    @Column(name = "email", length = 160, unique = true, nullable = false)
    private String email;

    @Builder.Default
    @Column(name = "perfil", length = 20, nullable = false)
    private String perfil = "USUARIO";

    @Column(name = "estado_id")
    private Integer estadoId;

    @CreationTimestamp
    @Column(name = "criado_em", updatable = false)
    private LocalDateTime criadoEm;

    @UpdateTimestamp
    @Column(name = "atualizado_em")
    private LocalDateTime atualizadoEm;
}
