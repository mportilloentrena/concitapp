package com.concitapp.citas.dto;

import java.time.LocalDate;
import java.time.LocalTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PostCitasInputDTO {
	private String nombre;
	private String apellidos;
	private String telefono;
	private String correoElectronico;
	private LocalDate fechaNacimiento;
	private String comentarios;
	private String idServicio;
	private LocalDate fecha;
	private LocalTime hora;

}
