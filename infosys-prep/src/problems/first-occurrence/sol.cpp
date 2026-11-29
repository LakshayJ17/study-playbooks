#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long target;
    cin >> n >> target;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    int lo = 0, hi = n - 1;
    int ans = -1;                      // stays -1 if the target never shows up
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;  // same as (lo+hi)/2 but cannot overflow
        if (a[mid] == target) {
            ans = mid;                 // found one, but an earlier one may exist
            hi = mid - 1;              // so keep searching the left half
        } else if (a[mid] < target) {
            lo = mid + 1;              // target is to the right
        } else {
            hi = mid - 1;              // target is to the left
        }
    }
    cout << ans << "\n";
    return 0;
}
