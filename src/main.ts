/**
 * La sala siempre es `number[][]` de 8x10 y contiene solo 0 para libre y 1 para ocupado.
 */

if (typeof document !== "undefined") {
  import("./style.css").then(() => {
    const app = document.querySelector<HTMLParagraphElement>("#app");
    if (app) {
      app.textContent = "If you can see this, Tailwind is working.";
    }
  });
}

console.log("Hello from src/main.ts");

/**
 * Crea una sala de cine representada como un arreglo bidimensional `number[][]`.
 * - 8 filas
 * - 10 columnas
 * - 0 = asiento libre
 * - 1 = asiento ocupado
 *
 * Devuelve una nueva matriz 8x10 inicializada con ceros.
 */
export function createTheater(): number[][] {
  const ROWS = 8;
  const COLS = 10;
  const theater: number[][] = [];

  for (let r = 0; r < ROWS; r++) {
    const row: number[] = [];
    for (let c = 0; c < COLS; c++) {
      row.push(0); // 0 indica asiento libre
    }
    theater.push(row);
  }

  return theater;
}

// Pequeña prueba por consola
const theater = createTheater();
console.log("Sala creada — filas:", theater.length, "columnas:", theater[0]?.length);
/**
 * Imprime la sala en consola en formato legible.
 * - Muestra columnas 1..10 en la cabecera
 * - Muestra filas 1..8 al inicio de cada línea
 * - "L" representa asiento libre (0)
 * - "X" representa asiento ocupado (1)
 *
 * No modifica la matriz `theater`.
 */
export function printTheater(theater: number[][]): void {
  const ROWS: number = theater.length;
  const COLS: number = theater[0]?.length ?? 0;

  // Cabecera de columnas
  let header: string = '   ';
  for (let c = 1; c <= COLS; c++) {
    header += ` ${c}`;
  }
  console.log(header);

  // Filas
  for (let r = 0; r < ROWS; r++) {
    // número de fila 1-based
    let line: string = (r + 1).toString().padStart(2, ' ') + ' ';
    for (let c = 0; c < COLS; c++) {
      const seat: number = theater[r][c];
      // Mostrar 'L' si 0, 'X' si 1
      line += ' ' + (seat === 0 ? 'L' : 'X');
    }
    console.log(line);
  }
}

/**
 * Intenta reservar un asiento usando coordenadas amigables (1-based).
 * - Valida rangos: fila 1..8, columna 1..10
 * - Convierte a índices internos restando 1
 * - Si inválido o ya ocupado muestra mensaje y devuelve false
 * - Si libre, marca con 1, muestra confirmación y devuelve true
 */
export function reserveSeat(theater: number[][], row: number, col: number): boolean {
  const ROWS: number = theater.length; // espera 8
  const COLS: number = theater[0]?.length ?? 0; // espera 10

  // Coordenadas 1-based del usuario -> índices 0-based
  const rowIndex: number = row - 1;
  const colIndex: number = col - 1;

  // Validar rango
  if (row < 1 || row > ROWS || col < 1 || col > COLS) {
    console.log(`Error: coordenadas fuera de rango (fila ${row}, col ${col}).`);
    return false;
  }

  // Verificar si ya está ocupado
  if (theater[rowIndex][colIndex] === 1) {
    console.log(`Error: el asiento fila ${row}, columna ${col} ya está ocupado.`);
    return false;
  }

  // Reservar asiento (mutación de la matriz)
  theater[rowIndex][colIndex] = 1;
  console.log(`Reservado: fila ${row}, columna ${col}.`);
  return true;
}

// Prueba: crear y mostrar la sala inicial
printTheater(theater);

// 3. Reservar fila 2, columna 3.
console.log('\nReservando fila 2, columna 3:');
reserveSeat(theater, 2, 3);

// 4. Intentar reservar otra vez fila 2, columna 3.
console.log('\nIntentando reservar de nuevo fila 2, columna 3:');
reserveSeat(theater, 2, 3);

// 5. Intentar reservar fila 9, columna 1. (fuera de rango)
console.log('\nIntentando reservar fila 9, columna 1 (fuera de rango):');
reserveSeat(theater, 9, 1);

// 6. Intentar reservar fila 1, columna 11. (fuera de rango)
console.log('\nIntentando reservar fila 1, columna 11 (fuera de rango):');
reserveSeat(theater, 1, 11);

// 7. Mostrar sala actualizada.
console.log('\nSala después de intentos de reserva:');
printTheater(theater);

/**
 * Recorre la matriz `theater` y cuenta asientos libres (0) y ocupados (1).
 * Imprime ambos totales en consola.
 */
export function countSeats(theater: number[][]): void {
  const ROWS: number = theater.length;
  const COLS: number = theater[0]?.length ?? 0;

  let freeCount: number = 0;
  let occupiedCount: number = 0;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (theater[r][c] === 0) {
        freeCount++;
      } else if (theater[r][c] === 1) {
        occupiedCount++;
      }
    }
  }

  console.log(`Asientos libres: ${freeCount} — Asientos ocupados: ${occupiedCount}`);
}

// Prueba para countSeats: crear sala, reservar algunos asientos, mostrar y contar
console.log('\n--- Prueba countSeats ---');
const theaterForCount: number[][] = createTheater();
reserveSeat(theaterForCount, 1, 1);
reserveSeat(theaterForCount, 1, 2);
reserveSeat(theaterForCount, 3, 5);
console.log('\nSala para conteo:');
printTheater(theaterForCount);
countSeats(theaterForCount);

/**
 * Busca el primer par de asientos libres consecutivos (dos ceros) en la misma fila.
 * - Si encuentra, imprime la fila y las dos columnas (1-based) y termina.
 * - Si no encuentra ninguno, imprime un mensaje indicando que no hay pares.
 *
 * No modifica la matriz.
 */
export function findTwoContiguousSeats(theater: number[][]): void {
  const ROWS: number = theater.length;
  const COLS: number = theater[0]?.length ?? 0;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS - 1; c++) {
      // Verificar dos ceros consecutivos en la misma fila
      if (theater[r][c] === 0 && theater[r][c + 1] === 0) {
        const rowDisplay: number = r + 1;
        const colA: number = c + 1;
        const colB: number = c + 2;
        console.log(`Hay dos asientos juntos en fila ${rowDisplay}, columnas ${colA} y ${colB}.`);
        return;
      }
    }
  }

  console.log('No hay dos asientos contiguos disponibles.');
}

// Pruebas para findTwoContiguousSeats
console.log('\n--- Prueba findTwoContiguousSeats: sala vacía ---');
const emptyTheater: number[][] = createTheater();
printTheater(emptyTheater);
findTwoContiguousSeats(emptyTheater);

console.log('\n--- Prueba findTwoContiguousSeats: sala parcialmente ocupada ---');
const partialTheater: number[][] = createTheater();
// Ocupamos algunos asientos para que el primer par esté más adelante
reserveSeat(partialTheater, 1, 1);
reserveSeat(partialTheater, 1, 2);
reserveSeat(partialTheater, 1, 3);
printTheater(partialTheater);
findTwoContiguousSeats(partialTheater);

console.log('\n--- Prueba findTwoContiguousSeats: sin pares disponibles ---');
const noPairTheater: number[][] = createTheater();
// Llenamos las filas con patrón 1,0,1,0... para evitar pares de ceros
for (let r = 0; r < noPairTheater.length; r++) {
  for (let c = 0; c < noPairTheater[r].length; c++) {
    noPairTheater[r][c] = (c % 2 === 0) ? 1 : 0;
  }
}
printTheater(noPairTheater);
findTwoContiguousSeats(noPairTheater);
