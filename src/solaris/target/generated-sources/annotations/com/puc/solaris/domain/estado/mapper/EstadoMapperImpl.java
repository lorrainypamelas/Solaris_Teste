package com.puc.solaris.domain.estado.mapper;

import com.puc.solaris.domain.estado.model.EstadoDTO;
import com.puc.solaris.infrastructure.entity.Estado;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-10-22T19:08:36-0300",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.44.0.v20251001-1143, environment: Java 21.0.8 (Eclipse Adoptium)"
)
@Component
public class EstadoMapperImpl implements EstadoMapper {

    @Override
    public EstadoDTO toDTO(Estado entity) {
        if ( entity == null ) {
            return null;
        }

        EstadoDTO.EstadoDTOBuilder estadoDTO = EstadoDTO.builder();

        estadoDTO.idIbge( entity.getIdIbge() );
        estadoDTO.nome( entity.getNome() );
        estadoDTO.regiao( entity.getRegiao() );
        estadoDTO.sigla( entity.getSigla() );

        return estadoDTO.build();
    }

    @Override
    public Estado toEntity(EstadoDTO dto) {
        if ( dto == null ) {
            return null;
        }

        Estado.EstadoBuilder estado = Estado.builder();

        estado.idIbge( dto.getIdIbge() );
        estado.nome( dto.getNome() );
        estado.regiao( dto.getRegiao() );
        estado.sigla( dto.getSigla() );

        return estado.build();
    }
}
