#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s, t;
    cin >> s >> t;
    int m = s.size(), n = t.size();

    // dp[i][j] = LCS length of the first i chars of s and first j chars of t
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));   // row 0 and column 0 stay 0
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s[i - 1] == t[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;              // match: diagonal + 1
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);   // best of up and left
            }
        }
    }
    cout << dp[m][n] << "\n";
    return 0;
}
