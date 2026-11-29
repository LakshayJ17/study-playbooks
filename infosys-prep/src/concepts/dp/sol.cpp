#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> money(n);
    for (int i = 0; i < n; i++) cin >> money[i];

    if (n == 0) { cout << 0 << "\n"; return 0; }

    // dp[i] = the most money we can take from houses 0..i
    vector<long long> dp(n);
    dp[0] = money[0];                               // base: one house, rob it
    if (n > 1) dp[1] = max(money[0], money[1]);     // base: two neighbours, rob the richer one

    for (int i = 2; i < n; i++) {
        long long skip = dp[i - 1];                 // leave house i
        long long rob = dp[i - 2] + money[i];       // rob house i, so house i-1 stays untouched
        dp[i] = max(skip, rob);
    }
    cout << dp[n - 1] << "\n";                      // answer: best over all houses
    return 0;
}
