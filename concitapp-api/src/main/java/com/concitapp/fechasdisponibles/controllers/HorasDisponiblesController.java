package com.concitapp.fechasdisponibles.controllers;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.concitapp.horasdisponibles.dto.GetHorasDisponiblesOutputDTO;

@RestController
public class HorasDisponiblesController {

	@GetMapping("/horas-disponibles")
	public GetHorasDisponiblesOutputDTO obtenerHorasDisponibles(@RequestParam LocalDate fecha) {
		System.out.println("Fecha recibida: " + fecha);

		// Creación de la lista mock
		List<LocalTime> lstHorasDisponibles = new ArrayList<>();

		// Rellenar la lista
		lstHorasDisponibles.add(LocalTime.of(10, 00));
		lstHorasDisponibles.add(LocalTime.of(10, 30));
		lstHorasDisponibles.add(LocalTime.of(11, 00));

		return new GetHorasDisponiblesOutputDTO(lstHorasDisponibles);
	}
}
