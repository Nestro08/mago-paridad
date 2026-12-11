"""Código de Hamming(7,4): codifica 4 bits de datos en 7 y corrige 1 error.

Posiciones (empezando en 1):  1   2   3   4   5   6   7
Contenido:                    p1  p2  d1  p4  d2  d3  d4
"""
import random


def codificar(d1, d2, d3, d4):
    p1 = d1 ^ d2 ^ d4          # vigila posiciones 1, 3, 5, 7
    p2 = d1 ^ d3 ^ d4          # vigila posiciones 2, 3, 6, 7
    p4 = d2 ^ d3 ^ d4          # vigila posiciones 4, 5, 6, 7
    return [p1, p2, d1, p4, d2, d3, d4]


def sindrome(bits):
    """Devuelve 0 si no hay error o la posición (1-7) del bit erróneo."""
    s = 0
    for p in (1, 2, 4):
        paridad = 0
        for pos in range(1, 8):
            if pos & p:
                paridad ^= bits[pos - 1]
        if paridad:
            s += p
    return s


def decodificar(bits):
    bits = bits[:]
    pos = sindrome(bits)
    if pos:
        bits[pos - 1] ^= 1     # corregimos el error
    return [bits[2], bits[4], bits[5], bits[6]], pos


if __name__ == "__main__":
    datos = [1, 0, 1, 1]
    palabra = codificar(*datos)
    print("Datos:   ", datos)
    print("Enviado: ", palabra)

    i = random.randrange(7)
    palabra[i] ^= 1
    print(f"Recibido:  {palabra}  (estropeado el bit {i + 1})")

    recuperados, pos = decodificar(palabra)
    print(f"Síndrome: {pos} -> corregido: {recuperados}")
    assert recuperados == datos
