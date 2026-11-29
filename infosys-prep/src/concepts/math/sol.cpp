#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Euclid: gcd(a, b) = gcd(b, a % b); stop when b becomes 0
long long gcdOf(long long a, long long b) {
    while (b != 0) { long long t = a % b; a = b; b = t; }
    return a;
}

// sieve of Eratosthenes: cross out multiples of each prime
int countPrimes(int n) {
    if (n < 2) return 0;
    vector<bool> isPrime(n + 1, true);
    isPrime[0] = isPrime[1] = false;
    for (int i = 2; i * i <= n; i++) {
        if (isPrime[i]) {
            for (int j = i * i; j <= n; j += i) isPrime[j] = false;   // smaller multiples were already crossed out
        }
    }
    int count = 0;
    for (int i = 2; i <= n; i++) if (isPrime[i]) count++;    // what is left uncrossed is prime
    return count;
}

// fast power: square the base, multiply it in when the current bit of exp is 1
long long power(long long base, long long exp, long long mod) {
    long long result = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) result = result * base % mod;
        base = base * base % mod;
        exp >>= 1;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    int n;
    cin >> a >> b >> n;
    long long g = gcdOf(a, b);
    cout << g << "\n";
    cout << a / g * b << "\n";          // lcm: divide first so it does not overflow
    cout << countPrimes(n) << "\n";
    cout << power(a, b, MOD) << "\n";
    return 0;
}
