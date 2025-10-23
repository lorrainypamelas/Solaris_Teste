package com.puc.solaris.domain.estado.service;

import com.puc.solaris.domain.estado.model.EstadoDTO;

import java.util.List;

public interface EstadoService {

    EstadoDTO salvar(EstadoDTO dto);

    List<EstadoDTO> listarTodos();

    EstadoDTO buscarPorId(Integer idIbge);

    EstadoDTO atualizar(Integer idIbge, EstadoDTO dto);

    void deletar(Integer idIbge);
}
