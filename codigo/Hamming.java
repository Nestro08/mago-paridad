import java.util.Arrays;
import java.util.Random;

/** Código de Hamming(7,4): codifica 4 bits de datos en 7 y corrige 1 error. */
public class Hamming {

    /** Posiciones 1..7 = p1 p2 d1 p4 d2 d3 d4 (en el array, índices 0..6). */
    static int[] codificar(int d1, int d2, int d3, int d4) {
        int p1 = d1 ^ d2 ^ d4;   // posiciones 1, 3, 5, 7
        int p2 = d1 ^ d3 ^ d4;   // posiciones 2, 3, 6, 7
        int p4 = d2 ^ d3 ^ d4;   // posiciones 4, 5, 6, 7
        return new int[]{p1, p2, d1, p4, d2, d3, d4};
    }

    /** 0 si no hay error; si no, la posición (1-7) del bit erróneo. */
    static int sindrome(int[] bits) {
        int s = 0;
        for (int p : new int[]{1, 2, 4}) {
            int paridad = 0;
            for (int pos = 1; pos <= 7; pos++) {
                if ((pos & p) != 0) paridad ^= bits[pos - 1];
            }
            if (paridad == 1) s += p;
        }
        return s;
    }

    public static void main(String[] args) {
        int[] datos = {1, 0, 1, 1};
        int[] palabra = codificar(datos[0], datos[1], datos[2], datos[3]);
        System.out.println("Enviado:  " + Arrays.toString(palabra));

        int i = new Random().nextInt(7);
        palabra[i] ^= 1;
        System.out.println("Recibido: " + Arrays.toString(palabra) + "  (estropeado el bit " + (i + 1) + ")");

        int pos = sindrome(palabra);
        if (pos != 0) palabra[pos - 1] ^= 1;
        System.out.println("Síndrome: " + pos + " -> corregido: " + Arrays.toString(palabra));
    }
}
