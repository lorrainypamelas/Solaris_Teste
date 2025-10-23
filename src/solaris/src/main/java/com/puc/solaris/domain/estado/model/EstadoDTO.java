package com.puc.solaris.domain.estado.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EstadoDTO implements Serializable {

    private Integer idIbge;
    private String sigla;
    private String nome;
    private String regiao;
}
