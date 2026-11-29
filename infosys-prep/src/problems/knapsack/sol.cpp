#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, W;
    cin >> n >> W;
    vector<int> wt(n);
    vector<long long> val(n);
    for (int i = 0; i < n; i++) cin >> wt[i];
    for (int i = 0; i < n; i++) cin >> val[i];

    vector<long long> dp(W + 1, 0);   // dp[w] = best value with capacity w, using items seen so far
    for (int i = 0; i < n; i++) {
        // go DOWN so dp[w - wt[i]] still means "without item i" (each item once)
        for (int w = W; w >= wt[i]; w--) {
            long long take = dp[w - wt[i]] + val[i];
            if (take > dp[w]) dp[w] = take;
        }
    }
    cout << dp[W] << "\n";
    return 0;
}
