#include <bits/stdc++.h>
using namespace std;

// binary form without leading zeros, e.g. 5 -> "101"
string toBinary(long long x) {
    if (x == 0) return "0";
    string s;
    while (x > 0) {
        s += char('0' + (x & 1));   // last switch
        x >>= 1;                    // slide right by one
    }
    reverse(s.begin(), s.end());
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    long long totalXor = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;

        int ones = 0;               // count set bits by switching off the lowest 1 each time
        long long y = x;
        while (y > 0) {
            y &= y - 1;
            ones++;
        }

        bool powerOfTwo = x > 0 && (x & (x - 1)) == 0;   // brackets matter in C++
        cout << x << ' ' << toBinary(x) << ' ' << ones << ' ' << (powerOfTwo ? "YES" : "NO") << "\n";
        totalXor ^= x;              // equal numbers cancel each other
    }
    cout << "XOR " << totalXor << "\n";
    return 0;
}
