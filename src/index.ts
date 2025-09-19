console.log("Estamos usando TypeScript");

let nombre: string = "Juan";
let edad: number = 30;
let esDesarrollador: boolean = true;

let habilidades: string[] = ["JavaScript", "TypeScript", "React"];

let generico : any = "Puede ser cualquier cosa";

interface Persona {
    nombre: string;
    edad: number;
    esDesarrollador: boolean;
    habilidades: string[];
}
let persona: Persona = {
    nombre: "Ana",
    edad: 25,
    esDesarrollador: false,
    habilidades: ["HTML", "CSS"]
};

let tupla: [string, number] = ["Hola", 42];

function saludar(persona: Persona): string {
    return `Hola, mi nombre es ${persona.nombre} y tengo ${persona.edad} años.`;
}