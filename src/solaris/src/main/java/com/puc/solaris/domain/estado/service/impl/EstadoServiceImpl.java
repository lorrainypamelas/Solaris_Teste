package com.puc.solaris.domain.estado.service.impl;

import com.puc.solaris.domain.estado.mapper.EstadoMapper;
import com.puc.solaris.domain.estado.model.EstadoDTO;
import com.puc.solaris.domain.estado.service.EstadoService;
import com.puc.solaris.infrastructure.entity.Estado;
import com.puc.solaris.infrastructure.repository.EstadoRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

@Service
@RequiredArgsConstructor
public class EstadoServiceImpl implements EstadoService {

    private final EstadoRepository repository;
    private final EstadoMapper mapper;

    @Override
    public EstadoDTO salvar(EstadoDTO dto) {
        Estado entity = mapper.toEntity(dto);
        Estado saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

    @Override
    public List<EstadoDTO> listarTodos() {
        return StreamSupport.stream(repository.findAll().spliterator(), false)
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public EstadoDTO buscarPorId(Integer idIbge) {
        return repository.findById(idIbge)
                .map(mapper::toDTO)
                .orElseThrow(() -> new EntityNotFoundException("Estado nao encontrado com id: " + idIbge));
    }

    @Override
    public EstadoDTO atualizar(Integer idIbge, EstadoDTO dto) {
        Estado entity = repository.findById(idIbge)
                .orElseThrow(() -> new EntityNotFoundException("Estado nao encontrado com id: " + idIbge));

        entity.setSigla(dto.getSigla());
        entity.setNome(dto.getNome());
        entity.setRegiao(dto.getRegiao());

        Estado updated = repository.save(entity);
        return mapper.toDTO(updated);
    }

    @Override
    public void deletar(Integer idIbge) {
        if (!repository.existsById(idIbge)) {
            throw new EntityNotFoundException("Estado nao encontrado com id: " + idIbge);
        }
        repository.deleteById(idIbge);
    }
}
