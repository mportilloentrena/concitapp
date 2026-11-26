
package com.concitapp.servicios.controllers;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.concitapp.servicios.dto.GetServiciosOutputDTO;
import com.concitapp.servicios.dto.ServicioDTO;


@RestController
public class ServiciosController {

	@GetMapping("/servicios")
	public GetServiciosOutputDTO obtenerServicios() {
		// creación lista mock
		List<ServicioDTO> lstServicios = new ArrayList<>();

		// rellenar la lista
		lstServicios.add(new ServicioDTO("1","Corte", "Corte de pelo personalizado.", 18d));
		lstServicios.add(new ServicioDTO("2","Color", "Coloración completa.", 45d));
		lstServicios.add(new ServicioDTO("3","Peinado", "Lavado y peinado.", 25d));

		return new GetServiciosOutputDTO(lstServicios);
	}
}
