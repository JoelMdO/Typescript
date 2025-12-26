//Define una función que tome como argumento una fecha de nacimiento en formato YYYY-MM-DD y
// devuelva la edad de la persona.
//Utiliza tipos básicos de TypeScript como string, number, Date, etc., según sea necesario en tu aplicación.
//Implementa la lógica necesaria para calcular la edad a partir de la fecha de nacimiento proporcionada

type DateString = Date;
type Age = number;

const yourAge = (birthDate: DateString): Age => {
  const yearOfBirth = birthDate.getFullYear();
  const currentYear = new Date().getFullYear();
  const age: Age = currentYear - yearOfBirth;
  return age;
};

const age = yourAge(new Date("1979-08-07"));
console.log(age);
