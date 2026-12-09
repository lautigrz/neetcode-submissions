type CeldaSudoku = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | ".";

const CELDAS_VALIDAS = new Set(["1", "2", "3", "4", "5", "6", "7", "8", "9", "."]);

function esCeldaValida(valor: string): valor is CeldaSudoku {
    return CELDAS_VALIDAS.has(valor);
}

class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */

    isValidSudoku(board: string[][]): boolean {
        const filas: Set<CeldaSudoku>[] = Array.from({ length: 9 }, () => new Set());
        const cols: Set<CeldaSudoku>[] = Array.from({ length: 9 }, () => new Set());
        const caja: Set<CeldaSudoku>[] = Array.from({ length: 9 }, () => new Set());

        for (let fila = 0; fila < 9; fila++) {
            for (let col = 0; col < 9; col++) {
                const valor = board[fila][col];

                if (!esCeldaValida(valor)) {
                    return false;
                }

                if (valor === ".") continue;

                const piso = Math.floor(fila / 3);
                const bloque = Math.floor(col / 3);
                const inxCaja = piso * 3 + bloque;

                if (filas[fila].has(valor) || cols[col].has(valor) || caja[inxCaja].has(valor)) {
                    return false;
                }

                filas[fila].add(valor);
                cols[col].add(valor);
                caja[inxCaja].add(valor);
            }
        }

        return true;
    }
}
