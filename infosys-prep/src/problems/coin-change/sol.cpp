#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, amount;
    cin >> n >> amount;
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];

    int INF = amount + 1;               // more coins than could ever be needed
    vector<int> dp(amount + 1, INF);    // dp[x] = fewest coins to make exactly x
    dp[0] = 0;                          // zero coins make zero

    for (int x = 1; x <= amount; x++) {
        for (int c : coins) {
            // if the last coin is c, we first had to make x - c
            if (c <= x && dp[x - c] + 1 < dp[x]) {
                dp[x] = dp[x - c] + 1;
            }
        }
    }
    cout << (dp[amount] != INF ? dp[amount] : -1) << "\n";
    return 0;
}
