#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    long long evenSum = 0;   // positions 0, 2, 4, ...
    long long oddSum = 0;    // positions 1, 3, 5, ...  (long long: the sums can pass 2 * 10^9)
    for (int i = 0; i < n; i++) {
        if (i % 2 == 0) evenSum += a[i];
        else oddSum += a[i];
    }
    cout << evenSum - oddSum << "\n";
    return 0;
}
