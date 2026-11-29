#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> arr(n), dep(n);
    for (auto& x : arr) cin >> x;
    for (auto& x : dep) cin >> x;

    sort(arr.begin(), arr.end());   // arrival times, sorted
    sort(dep.begin(), dep.end());   // departure times, sorted separately

    int i = 0, j = 0, platforms = 0, best = 0;
    while (i < n) {
        if (arr[i] <= dep[j]) {     // next event is an arrival (ties: arrival first)
            platforms++;
            i++;
            best = max(best, platforms);
        } else {                    // next event is a departure
            platforms--;
            j++;
        }
    }
    cout << best << "\n";
    return 0;
}
