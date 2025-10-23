package com.puc.solaris.domain.usuario.service.impl;

import com.puc.solaris.domain.usuario.mapper.UsuarioMapper;
import com.puc.solaris.domain.usuario.model.UsuarioDTO;
import com.puc.solaris.domain.usuario.service.UsuarioService;
import com.puc.solaris.infrastructure.entity.Usuario;
import com.puc.solaris.infrastructure.repository.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

@Service
@RequiredArgsConstructor
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository repository;
    private final UsuarioMapper mapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UsuarioDTO salvar(UsuarioDTO dto) {
        Usuario entity = mapper.toEntity(dto);
        entity.setSenha(passwordEncoder.encode(dto.getSenha()));
        Usuario savedEntity = repository.save(entity);
        return mapper.toDTO(savedEntity);
    }

    @Override
    public List<UsuarioDTO> listarTodos() {
        return StreamSupport.stream(repository.findAll().spliterator(), false)
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public UsuarioDTO buscarPorId(Long id) {
        return repository.findById(id)
                .map(mapper::toDTO)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado com o id: " + id));
    }

    @Override
    public UsuarioDTO atualizar(Long id, UsuarioDTO dto) {
        Usuario entity = repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado com o id: " + id));

        entity.setNome(dto.getNome());
        entity.setEmail(dto.getEmail());
        entity.setPerfil(dto.getPerfil());
        entity.setEstadoId(dto.getEstadoId());
        if (dto.getSenha() != null && !dto.getSenha().isEmpty()) {
            entity.setSenha(passwordEncoder.encode(dto.getSenha()));
        }

        Usuario updatedEntity = repository.save(entity);
        return mapper.toDTO(updatedEntity);
    }

    @Override
    public void deletar(Long id) {
        if (!repository.existsById(id)) {
            throw new EntityNotFoundException("Usuário não encontrado com o id: " + id);
        }
        repository.deleteById(id);
    }

    @Override
    public boolean login(String email, String senha) {
        Usuario usuario = repository.findByEmail(email)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado com o email: " + email));
        return passwordEncoder.matches(senha, usuario.getSenha());
    }
}
