#include <bits/stdc++.h>
using namespace std;

// First index i with a[i] >= x, or a.size() if there is none.
int lowerBound(const vector<long long>& a, long long x) {
    int lo = 0, hi = (int)a.size() - 1, ans = (int)a.size();
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) { ans = mid; hi = mid - 1; }  // could be the answer; look left
        else lo = mid + 1;                             // too small; go right
    }
    return ans;
}

// Largest v with v * v <= m: binary search on the answer.
long long intSqrt(long long m) {
    long long lo = 0, hi = min(m, 1000000000LL), ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid * mid <= m) { ans = mid; lo = mid + 1; } // "yes": try bigger
        else hi = mid - 1;                               // "no": too big
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    long long m;
    cin >> m;

    cout << lowerBound(a, x) << "\n";
    cout << intSqrt(m) << "\n";
    return 0;
}
