#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long exp;
    cin >> n >> exp;

    // monsters[i] = {power, bonus}, kept together
    vector<pair<long long, long long>> monsters(n);
    for (int i = 0; i < n; i++) cin >> monsters[i].first;
    for (int i = 0; i < n; i++) cin >> monsters[i].second;

    // pairs sort by power first, weakest first
    sort(monsters.begin(), monsters.end());

    int beaten = 0;
    for (auto& [p, b] : monsters) {
        if (exp < p) break;   // too weak for this one, so too weak for the rest
        exp += b;             // win: collect the bonus
        beaten++;
    }
    cout << beaten << "\n";
    return 0;
}
