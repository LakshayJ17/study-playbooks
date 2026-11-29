#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);               // positive numbers
    for (auto& x : a) cin >> x;

    int L = 0;
    long long windowSum = 0;
    int best = 0;
    for (int R = 0; R < n; R++) {
        windowSum += a[R];                // expand: a[R] comes in
        while (windowSum > S) {           // too big: shrink from the left
            windowSum -= a[L];
            L++;
        }
        best = max(best, R - L + 1);      // window L..R is valid now
    }
    cout << best << "\n";
    return 0;
}
