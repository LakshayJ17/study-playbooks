#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> a(n);
    int maxValue = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; maxValue = max(maxValue, a[i]); }
    int budget = n / 2;

    // every XOR of these numbers is below M = 2^bits (next power of two above the max)
    int M = 1, bits = 0;
    while (M <= maxValue) { M *= 2; bits++; }

    // Shortcut: any XOR that can be made at all needs at most `bits` numbers.
    // So if the budget is at least `bits`, the budget never stops us: find every reachable XOR.
    if (budget >= bits) {
        unordered_set<int> reachable = {0};
        for (int v : a) {
            if (!reachable.count(v)) {                // v adds new values only if it is not reachable yet
                vector<int> added;
                for (int x : reachable) added.push_back(x ^ v);
                reachable.insert(added.begin(), added.end());
            }
        }
        cout << *max_element(reachable.begin(), reachable.end()) << "\n";
        return 0;
    }

    int INF = n + 1;                          // "cannot be made"
    vector<int> minCount(M, INF), next(M);    // minCount[x] = fewest numbers whose XOR is x
    minCount[0] = 0;                          // choosing nothing gives 0

    for (int v : a) {
        // skip v (keep old) or take v on top of x ^ v
        for (int x = 0; x < M; x++) next[x] = min(minCount[x], minCount[x ^ v] + 1);
        swap(minCount, next);
    }

    int answer = 0;
    for (int x = M - 1; x >= 1; x--) {        // largest value first, at least one number
        if (minCount[x] <= budget) { answer = x; break; }
    }
    cout << answer << "\n";
    return 0;
}
