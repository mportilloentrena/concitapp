package com.concitapp.servicios.dto;

/* Importamos las anotaciones de Lombok */
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/* DTO que define la información de un servicio */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ServicioDTO {

	private String id;

	/* Nombre del servicio */
	private String nombre;

	/* Descripción del servicio */
	private String descripcion;

	/* Precio del servicio */
	private Double precio;
}
