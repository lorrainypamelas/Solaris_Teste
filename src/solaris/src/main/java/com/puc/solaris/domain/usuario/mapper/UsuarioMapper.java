package com.puc.solaris.domain.usuario.mapper;

import com.puc.solaris.domain.usuario.model.UsuarioDTO;
import com.puc.solaris.infrastructure.entity.Usuario;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UsuarioMapper {

    UsuarioDTO toDTO(Usuario entity);

    Usuario toEntity(UsuarioDTO dto);
}
