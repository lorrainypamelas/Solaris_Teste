package com.puc.solaris.domain.usuario.mapper;

import com.puc.solaris.domain.usuario.model.UsuarioDTO;
import com.puc.solaris.infrastructure.entity.Usuario;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-10-22T19:08:36-0300",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.44.0.v20251001-1143, environment: Java 21.0.8 (Eclipse Adoptium)"
)
@Component
public class UsuarioMapperImpl implements UsuarioMapper {

    @Override
    public UsuarioDTO toDTO(Usuario entity) {
        if ( entity == null ) {
            return null;
        }

        UsuarioDTO.UsuarioDTOBuilder usuarioDTO = UsuarioDTO.builder();

        usuarioDTO.atualizadoEm( entity.getAtualizadoEm() );
        usuarioDTO.criadoEm( entity.getCriadoEm() );
        usuarioDTO.email( entity.getEmail() );
        usuarioDTO.estadoId( entity.getEstadoId() );
        usuarioDTO.id( entity.getId() );
        usuarioDTO.nome( entity.getNome() );
        usuarioDTO.perfil( entity.getPerfil() );
        usuarioDTO.senha( entity.getSenha() );

        return usuarioDTO.build();
    }

    @Override
    public Usuario toEntity(UsuarioDTO dto) {
        if ( dto == null ) {
            return null;
        }

        Usuario.UsuarioBuilder usuario = Usuario.builder();

        usuario.atualizadoEm( dto.getAtualizadoEm() );
        usuario.criadoEm( dto.getCriadoEm() );
        usuario.email( dto.getEmail() );
        usuario.estadoId( dto.getEstadoId() );
        usuario.id( dto.getId() );
        usuario.nome( dto.getNome() );
        usuario.perfil( dto.getPerfil() );
        usuario.senha( dto.getSenha() );

        return usuario.build();
    }
}
