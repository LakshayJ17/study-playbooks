#include <bits/stdc++.h>
using namespace std;

// true if every digit of m written in this base is the same
bool allSame(long long m, long long base) {
    long long last = m % base;
    while (m > 0) {
        if (m % base != last) return false;
        m /= base;
    }
    return true;
}

int main() {
    long long m;
    cin >> m;

    // tiny cases: one digit only
    if (m == 1) { cout << 2 << "\n"; return 0; }   // "1" in base 2
    if (m == 2) { cout << 3 << "\n"; return 0; }   // "2" in base 3

    // Part 1: small bases. If base*base <= m, m has 3 or more digits, so just check.
    for (long long base = 2; base * base <= m; base++) {
        if (allSame(m, base)) { cout << base << "\n"; return 0; }
    }

    // Part 2: bigger bases give at most 2 digits "dd", meaning m = d*(base+1).
    long long best = m - 1;                 // always works: m = "11" in base m-1
    for (long long d = 1; d * d <= m; d++) {
        if (m % d == 0) {
            long long b = m / d - 1;
            if (b > d) best = min(best, b);  // a digit must be smaller than the base
        }
    }
    cout << best << "\n";
    return 0;
}
