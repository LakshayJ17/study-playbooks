#include <bits/stdc++.h>
using namespace std;

int main() {
    // these two lines make cin/cout fast enough for 10^6 numbers
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    long long total = 0;          // long long: the sum can pass 2 * 10^9
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        total += x;
    }
    cout << total << "\n";        // "\n" instead of endl (endl is slow)
    return 0;
}
