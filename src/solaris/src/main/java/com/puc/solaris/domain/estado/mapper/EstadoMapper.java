package com.puc.solaris.domain.estado.mapper;

import com.puc.solaris.domain.estado.model.EstadoDTO;
import com.puc.solaris.infrastructure.entity.Estado;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface EstadoMapper {

    EstadoDTO toDTO(Estado entity);

    Estado toEntity(EstadoDTO dto);
}
