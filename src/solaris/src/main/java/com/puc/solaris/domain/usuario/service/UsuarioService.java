package com.puc.solaris.domain.usuario.service;

import com.puc.solaris.domain.usuario.model.UsuarioDTO;

import java.util.List;

public interface UsuarioService {

    UsuarioDTO salvar(UsuarioDTO dto);

    boolean login(String email, String senha);

    List<UsuarioDTO> listarTodos();

    UsuarioDTO buscarPorId(Long id);

    UsuarioDTO atualizar(Long id, UsuarioDTO dto);

    void deletar(Long id);
}
