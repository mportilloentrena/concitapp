package com.concitapp.horasdisponibles.controllers;

import java.util.ArrayList;
import java.util.List;
import java.time.LocalDate;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.concitapp.fechasdisponibles.dto.GetFechasDisponiblesOutputDTO;

@RestController
public class FechasDisponiblesController {

	@GetMapping("/fechas-disponibles")
	public GetFechasDisponiblesOutputDTO obtenerFechasDisponibles() {

		// Creación de la lista mock
		List<LocalDate> lstFechasDisponibles = new ArrayList<>();
		// Rellenar la lista
		lstFechasDisponibles.add(LocalDate.of(2026, 11, 25));
		lstFechasDisponibles.add(LocalDate.of(2026, 11, 27));
		lstFechasDisponibles.add(LocalDate.of(2026, 11, 28));
		
		return new GetFechasDisponiblesOutputDTO(lstFechasDisponibles);
	}
}
