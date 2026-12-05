package com.concitapp.fechasdisponibles.controllers;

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
		lstFechasDisponibles.add(LocalDate.now());
		lstFechasDisponibles.add(LocalDate.now().plusDays(1));
		lstFechasDisponibles.add(LocalDate.now().plusDays(3));
		lstFechasDisponibles.add(LocalDate.now().plusWeeks(1));
		lstFechasDisponibles.add(LocalDate.now().plusWeeks(1).plusDays(1));

		return new GetFechasDisponiblesOutputDTO(lstFechasDisponibles);
	}
}
