#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long m, h;
    cin >> n >> m >> h;
    vector<long long> villains(n);
    long long remaining = 0;
    for (int i = 0; i < n; i++) {
        cin >> villains[i];
        remaining += villains[i];
    }

    // total health of all heroes together (can reach 2 * 10^14, so long long)
    long long heroTotal = m * h;

    // every fight takes the same amount from both sides,
    // so the heroes lose exactly sum(villains) health in total.
    int removed = 0;
    while (remaining > heroTotal) {        // too strong: drop the front villain
        remaining -= villains[removed];
        removed++;
    }
    cout << removed << "\n";
    return 0;
}
