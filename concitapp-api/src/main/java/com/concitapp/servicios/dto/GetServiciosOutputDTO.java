package com.concitapp.servicios.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetServiciosOutputDTO {
	private List<ServicioDTO> servicios;
}
