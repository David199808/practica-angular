export type PersonajeApi = {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
};

export type RespuestaApi = {
  results: PersonajeApi[];
};
