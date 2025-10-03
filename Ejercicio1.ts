function sumaRecursiva(arr: number[]): number {
  return arr.length == 0 ? 0 : arr.shift() as number + sumaRecursiva(arr);
}
 
// Ejemplo de uso:
const numeros = [1, 2, 3, 4, 5];
const resultadoSuma = sumaRecursiva(numeros);
console.log(`La suma recursiva es: ${resultadoSuma}`); // Debería imprimir 15