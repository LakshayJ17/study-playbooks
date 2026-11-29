#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    // value -> how many times it appears
    unordered_map<long long, int> count;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        count[x]++;
    }

    int repeated = 0;   // different values that appear 2+ times
    int once = 0;       // values that appear exactly once
    for (auto& [value, c] : count) {
        if (c > 1) repeated++;
        else once++;
    }
    cout << repeated << " " << once << "\n";
    return 0;
}
