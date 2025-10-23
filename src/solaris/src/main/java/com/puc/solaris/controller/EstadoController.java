package com.puc.solaris.controller;

import com.puc.solaris.domain.estado.model.EstadoDTO;
import com.puc.solaris.domain.estado.service.EstadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/estados")
@RequiredArgsConstructor
public class EstadoController {

    private final EstadoService service;

    @PostMapping
    public ResponseEntity<EstadoDTO> criar(@RequestBody EstadoDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.salvar(dto));
    }

    @GetMapping
    public ResponseEntity<List<EstadoDTO>> listar() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EstadoDTO> buscarPorId(@PathVariable("id") Integer idIbge) {
        return ResponseEntity.ok(service.buscarPorId(idIbge));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EstadoDTO> atualizar(@PathVariable("id") Integer idIbge, @RequestBody EstadoDTO dto) {
        return ResponseEntity.ok(service.atualizar(idIbge, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable("id") Integer idIbge) {
        service.deletar(idIbge);
        return ResponseEntity.noContent().build();
    }
}
