#include <bits/stdc++.h>
using namespace std;

const long long MOD = 10000;   // the modulus reported for this problem; check your statement

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;

    // ways[v] = number of valid arrays of the current length that END with value v
    vector<long long> ways(n + 1, 1);
    ways[0] = 0;                                   // length 1: every single value is one array

    for (int step = 1; step < k; step++) {         // grow the arrays one element at a time
        vector<long long> newWays(n + 1, 0);
        for (int v = 1; v <= n; v++) {
            if (ways[v] == 0) continue;
            // the next element must be a multiple of v: v, 2v, 3v, ...
            for (int m = v; m <= n; m += v) newWays[m] = (newWays[m] + ways[v]) % MOD;
        }
        ways = newWays;
    }

    long long total = 0;
    for (int v = 1; v <= n; v++) total = (total + ways[v]) % MOD;
    cout << total << "\n";
    return 0;
}
