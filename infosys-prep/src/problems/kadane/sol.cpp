#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    long long cur = a[0];    // best total of a block that ends at the current number
    long long best = a[0];   // best total seen anywhere so far
    for (int i = 1; i < n; i++) {
        // either extend the previous block or start a new block at a[i]
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    cout << best << "\n";
    return 0;
}
