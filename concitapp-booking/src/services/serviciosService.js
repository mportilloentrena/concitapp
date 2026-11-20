const servicios = [
  {
    id: 1,
    nombre: 'Corte',
    descripcion: 'Corte de pelo personalizado.',
    precio: 18
  },
  {
    id: 2,
    nombre: 'Color',
    descripcion: 'Coloración completa.',
    precio: 45
  },
  {
    id: 3,
    nombre: 'Peinado',
    descripcion: 'Lavado y peinado.',
    precio: 25
  }
]

export const obtenerServicios = () => {
  return servicios
}