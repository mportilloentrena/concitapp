package com.concitapp.citas.controllers;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.concitapp.citas.dto.PostCitasInputDTO;
import com.concitapp.citas.dto.PostCitasOutputDTO;

@RestController
public class CitasController {

	@PostMapping("/citas")
	public PostCitasOutputDTO postCitas(@RequestBody PostCitasInputDTO input) {
		// procesar input
		System.out.println(input.toString());

		PostCitasOutputDTO citasOutput = new PostCitasOutputDTO("asdf");

		return citasOutput;
	}

}
