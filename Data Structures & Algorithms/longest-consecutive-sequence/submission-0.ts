class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if (nums.length === 0) return 0;

        const sinDuplicados = new Set(nums);

        let maxLongitud = 0;
        for (const num of sinDuplicados) {
            const valor = num - 1;

            if (!sinDuplicados.has(valor)) {
                let contador = 0;
                let siguienteNumero = valor + 1;
                while (sinDuplicados.has(siguienteNumero)) {
                    siguienteNumero = siguienteNumero + 1;
                    contador++;
                }

                if (contador > maxLongitud) {
                    maxLongitud = contador;
                }
            }
        }

        return maxLongitud;
    }
}
