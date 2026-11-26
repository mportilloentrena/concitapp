package com.concitapp.horasdisponibles.dto;
import lombok.AllArgsConstructor;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetHorasDisponiblesOutputDTO {
	private List<LocalTime> horasDisponibles;

}









