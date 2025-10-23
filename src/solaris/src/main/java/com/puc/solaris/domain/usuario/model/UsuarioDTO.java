package com.puc.solaris.domain.usuario.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonProperty;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UsuarioDTO implements Serializable {

    private Long id;
    private String nome;
    private String email;
    private String perfil;
    private Integer estadoId;
    private LocalDateTime criadoEm;
    private LocalDateTime atualizadoEm;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String senha;
}
