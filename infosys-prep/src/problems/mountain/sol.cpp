#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    // a mountain looks like: c, c+1, c+2, ..., c+2, c+1, c
    // position i must hold c + (distance of i from the nearer end)
    unordered_map<long long, int> count;
    int best = 0;
    for (int i = 0; i < n; i++) {
        long long value;
        cin >> value;
        int dist = min(i, n - 1 - i);
        long long c = value - dist;              // the c this element "votes" for
        best = max(best, ++count[c]);
    }

    // keep the elements that agree on the most popular c, change the rest
    cout << n - best << "\n";
    return 0;
}
