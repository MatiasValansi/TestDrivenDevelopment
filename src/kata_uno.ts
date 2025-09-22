export function add(numbers : string) {
    
    //Convierto la cadena de Strings a una lista de Numbers
    let resultado: number[] = numbers.split(",").map(cadaNumero => Number(cadaNumero))

    let sumatoria: number = 0

    for (let cadaNumero = 0; cadaNumero < resultado.length; cadaNumero++) {
        sumatoria += resultado[cadaNumero];        
    }
    
    return sumatoria
}

console.log(add("1,2,3"));
