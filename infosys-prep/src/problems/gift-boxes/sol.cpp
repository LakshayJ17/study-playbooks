#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<long long> raw(n);
    for (auto& x : raw) cin >> x;

    if (k > n) { cout << -1 << "\n"; return 0; }   // cannot make k non-empty boxes

    // map each type to a small id 0..n-1 so we can use an array as a "seen" marker
    map<long long, int> id;
    vector<int> gifts(n);
    for (int i = 0; i < n; i++) {
        if (!id.count(raw[i])) { int next = id.size(); id[raw[i]] = next; }
        gifts[i] = id[raw[i]];
    }

    // dp[b][i] = best total for the first i gifts packed into b boxes (-1 = impossible)
    vector<vector<int>> dp(k + 1, vector<int>(n + 1, -1));
    dp[0][0] = 0;

    vector<int> seenAt(n, 0);   // seenAt[type] == stamp means "already in the last box"
    int stamp = 0;
    for (int b = 1; b <= k; b++) {
        for (int i = b; i <= n; i++) {
            stamp++;
            int distinct = 0, best = -1;
            for (int j = i - 1; j >= b - 1; j--) {           // last box = gifts j .. i-1
                if (seenAt[gifts[j]] != stamp) { seenAt[gifts[j]] = stamp; distinct++; }
                if (dp[b - 1][j] >= 0) best = max(best, dp[b - 1][j] + distinct);
            }
            dp[b][i] = best;
        }
    }
    cout << dp[k][n] << "\n";
    return 0;
}
