/**
Implementá una función simple llamada add, que toma un string como entrada y devuelve la suma de los números contenidos en él.
type Add = (numbers: string) => number

Un ejemplo de uso sería:

const result = add("1,2,3")
      //^ "6"

Sugerencias de requerimientos adicionales
Agregá soporte para números negativos.
Agregá soporte para números decimales.
Agregá soporte para diferentes delimitadores.
Agregá soporte para números en notación científica.

*/

import { describe, test, expect } from "vitest";
import { add } from "./kata_uno";

describe("add", () => {
      test("Le doy números para determinar su suma", () => {
            const result = add("1,2,3");
            expect(result).toBe(6)
      });
      test("Le doy números para determinar su suma", () => {
            const result = add("4,5,6");
            expect(result).toBe(15)
      });
})