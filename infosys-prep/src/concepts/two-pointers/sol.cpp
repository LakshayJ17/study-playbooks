#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> a(n);               // already sorted, smallest first
    for (auto& x : a) cin >> x;
    long long target;
    cin >> target;

    int L = 0, R = n - 1;
    while (L < R) {
        long long s = a[L] + a[R];
        if (s == target) {
            cout << L << " " << R << "\n";
            return 0;
        }
        if (s > target) R--;   // too big: a[R] cannot pair with anyone, drop it
        else L++;              // too small: a[L] cannot pair with anyone, drop it
    }
    cout << -1 << "\n";
    return 0;
}
