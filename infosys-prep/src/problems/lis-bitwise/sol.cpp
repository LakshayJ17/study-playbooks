#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    // (x & y) * 2 < (x | y) holds exactly when x and y have different highest bits.
    // So a valid chain is one where the bit length strictly increases.
    vector<int> best(64, 0);   // best[L] = longest chain ending with bit length L

    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        int L = 0;                            // bit length: 12 -> 4, 0 -> 0
        while ((x >> L) > 0) L++;
        int cur = 1;
        for (int s = 0; s < L; s++) cur = max(cur, best[s] + 1);   // extend a shorter-bit chain
        best[L] = max(best[L], cur);
    }

    cout << *max_element(best.begin(), best.end()) << "\n";
    return 0;
}
