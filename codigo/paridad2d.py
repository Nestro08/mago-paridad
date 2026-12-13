"""Paridad bidimensional: el truco del mago binario.

El mago añade un bit de paridad par a cada fila y a cada columna (y uno en la
esquina). Para encontrar la casilla volteada solo recalcula paridades: la suma
módulo 2 de una línea es el XOR de sus bits.
"""
import random
from functools import reduce


def xor(bits):
    """Suma módulo 2 de una lista de bits."""
    return reduce(lambda a, b: a ^ b, bits, 0)


def anadir_paridad(datos):
    """datos: n×n de 0/1  ->  (n+1)×(n+1) con paridad par en filas y columnas."""
    tablero = [fila + [xor(fila)] for fila in datos]
    tablero.append([xor(col) for col in zip(*tablero)])   # incluye la esquina
    return tablero


def diagnostico(t):
    filas = [r for r, fila in enumerate(t) if xor(fila)]
    cols = [c for c, col in enumerate(zip(*t)) if xor(col)]
    if not filas and not cols:
        return "Todo cuadra (0 errores, o un número que se cancela)", None
    if len(filas) == 1 and len(cols) == 1:
        return f"Un error en la fila {filas[0] + 1}, columna {cols[0] + 1}", (filas[0], cols[0])
    return (f"Error detectado (filas {[f + 1 for f in filas]}, "
            f"columnas {[c + 1 for c in cols]}), no corregible"), None


def mostrar(t):
    for fila in t:
        print(" ".join("█" if b else "·" for b in fila))


if __name__ == "__main__":
    n = 5
    datos = [[random.randint(0, 1) for _ in range(n)] for _ in range(n)]
    t = anadir_paridad(datos)
    mostrar(t)

    # Un error: el mago lo encuentra y lo corrige
    r, c = random.randrange(n + 1), random.randrange(n + 1)
    t[r][c] ^= 1
    texto, casilla = diagnostico(t)
    print(f"\nVolteo ({r + 1}, {c + 1}) -> {texto}")
    t[casilla[0]][casilla[1]] ^= 1                      # corregir
    print("Tras corregir:", diagnostico(t)[0])

    # Dos errores en filas y columnas distintas: se detecta, pero no se corrige
    t[0][0] ^= 1
    t[2][3] ^= 1
    print("\nVolteo (1, 1) y (3, 4) ->", diagnostico(t)[0])

    # Redundancia = bits añadidos / bits de datos
    print("\nTamaño  datos  añadidos  redundancia")
    for k in (2, 4, 6, 8, 16):
        print(f"{k:>2}×{k:<4} {k * k:>5} {2 * k + 1:>9} {(2 * k + 1) / (k * k):>12.1%}")
