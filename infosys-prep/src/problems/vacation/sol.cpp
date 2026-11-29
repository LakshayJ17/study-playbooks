#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;
    vector<int> days(m);
    for (int i = 0; i < m; i++) cin >> days[i];

    // busy days, sorted, each day only once
    sort(days.begin(), days.end());
    days.erase(unique(days.begin(), days.end()), days.end());

    // we can cancel every obligation: the whole range is free
    if (k >= (int)days.size()) { cout << n << "\n"; return 0; }

    // fences: day 0 and day n+1 act like walls at both ends
    vector<int> fence;
    fence.push_back(0);
    for (int d : days) fence.push_back(d);
    fence.push_back(n + 1);

    int best = 0;
    // cancelling the k obligations between fence[i] and fence[i+k+1]
    for (int i = 0; i + k + 1 < (int)fence.size(); i++) {
        int freeDays = fence[i + k + 1] - fence[i] - 1;   // days strictly between the two walls
        best = max(best, freeDays);
    }
    cout << best << "\n";
    return 0;
}
