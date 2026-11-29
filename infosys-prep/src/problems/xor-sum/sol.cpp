#include <bits/stdc++.h>
using namespace std;

const int BITS = 31;   // numbers are at most 10^9 < 2^30
long long n;
long long cnt[BITS];

// XorSum(x) computed bit by bit
long long value(long long x) {
    long long total = 0;
    for (int b = 0; b < BITS; b++) {
        if ((x >> b) & 1) total += (n - cnt[b]) << b;  // numbers without the bit light up
        else total += cnt[b] << b;                      // numbers with the bit light up
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long k;
    cin >> n >> k;

    // cnt[b] = how many numbers have bit b switched on
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        for (int b = 0; b < BITS; b++) if ((v >> b) & 1) cnt[b]++;
    }

    // best pattern if there were no limit
    long long freeMask = 0;
    for (int b = 0; b < BITS; b++) if (n - cnt[b] > cnt[b]) freeMask |= 1LL << b;

    long long best = value(k);                           // candidate: x = K
    for (int b = 0; b < BITS; b++) {
        if ((k >> b) & 1) {
            long long high = (k >> (b + 1)) << (b + 1);  // K's bits above b, bit b becomes 0
            long long low = freeMask & ((1LL << b) - 1); // free choice below b
            best = max(best, value(high | low));
        }
    }
    cout << best << "\n";
    return 0;
}
