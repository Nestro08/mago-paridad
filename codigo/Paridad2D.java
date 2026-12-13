import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/** Paridad bidimensional: el truco del mago binario. */
public class Paridad2D {

    /** Añade paridad par a cada fila y columna (y la esquina). */
    static int[][] anadirParidad(int[][] datos) {
        int n = datos.length;
        int[][] t = new int[n + 1][n + 1];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                t[r][c] = datos[r][c];
                t[r][n] ^= datos[r][c];          // suma módulo 2 = XOR
            }
        }
        for (int c = 0; c <= n; c++) {
            for (int r = 0; r < n; r++) t[n][c] ^= t[r][c];
        }
        return t;
    }

    static List<Integer> filasMal(int[][] t) {
        List<Integer> res = new ArrayList<>();
        for (int r = 0; r < t.length; r++) {
            int x = 0;
            for (int b : t[r]) x ^= b;
            if (x == 1) res.add(r);
        }
        return res;
    }

    static List<Integer> columnasMal(int[][] t) {
        List<Integer> res = new ArrayList<>();
        for (int c = 0; c < t.length; c++) {
            int x = 0;
            for (int[] fila : t) x ^= fila[c];
            if (x == 1) res.add(c);
        }
        return res;
    }

    static String diagnostico(int[][] t) {
        List<Integer> f = filasMal(t), c = columnasMal(t);
        if (f.isEmpty() && c.isEmpty()) return "Todo cuadra";
        if (f.size() == 1 && c.size() == 1)
            return "Un error en la fila " + (f.get(0) + 1) + ", columna " + (c.get(0) + 1);
        return "Error detectado (fallan " + f.size() + " filas y " + c.size() + " columnas), no corregible";
    }

    public static void main(String[] args) {
        Random rnd = new Random();
        int n = 5;
        int[][] datos = new int[n][n];
        for (int[] fila : datos) for (int c = 0; c < n; c++) fila[c] = rnd.nextInt(2);
        int[][] t = anadirParidad(datos);

        int r = rnd.nextInt(n + 1), c = rnd.nextInt(n + 1);
        t[r][c] ^= 1;
        System.out.println("Volteo (" + (r + 1) + ", " + (c + 1) + ") -> " + diagnostico(t));
        t[r][c] ^= 1;

        t[0][0] ^= 1;
        t[2][3] ^= 1;
        System.out.println("Volteo (1, 1) y (3, 4) -> " + diagnostico(t));

        for (int k : new int[]{2, 4, 6, 8, 16}) {
            System.out.printf("%2dx%-2d  redundancia = %d/%d = %.1f%%%n",
                    k, k, 2 * k + 1, k * k, 100.0 * (2 * k + 1) / (k * k));
        }
    }
}
