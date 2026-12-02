from Crypto.Util.number import getPrime, isPrime, bytes_to_long
from math import isqrt


def generate_pq():
    bit = 1024
    while True:
        p = getPrime(bit)
        q = (isqrt(p ** 3 - p + 1) + isqrt(p ** 3 + p + 1))
        q |= 1
        if isPrime(q):
            return p, q


p, q = generate_pq()
n = p * q
e = 0x10001

m = bytes_to_long(b"FAKE-FLAG")
c = pow(m, e, n)

print(f'{n = }')
print(f'{c = }')
