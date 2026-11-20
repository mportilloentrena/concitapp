
package com.concitapp.saludos.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.concitapp.saludos.dto.SaludoDirigidoDTO;

@RestController
public class SaludoController {

    @GetMapping("/api/saludo")
    public String saludar() {
        return "¡Hola! ConcitApp API está funcionando";
    }

    @GetMapping("/api/saludo-dirigido")
    public SaludoDirigidoDTO obtenerSaludoDirigido() {

        return new SaludoDirigidoDTO(
            "¡Bienvenida a ConcitApp!",
            "María",
            "ConcitApp Booking",
            1
        );
    }
}
