package com.concitapp.saludos.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SaludoDirigidoDTO {
	private String mensaje;
	private String destinatario;
	private String aplicacion;
	private int version;
}
