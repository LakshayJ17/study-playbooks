#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<long long, long long>> meetings(n);   // {start, end}
    for (auto& m : meetings) cin >> m.first >> m.second;

    // the meeting that ends first frees the room soonest, so sort by end time
    sort(meetings.begin(), meetings.end(), [](const auto& x, const auto& y) {
        if (x.second != y.second) return x.second < y.second;
        return x.first < y.first;
    });

    int count = 0;
    long long lastEnd = LLONG_MIN;                   // nothing taken yet, so any meeting fits
    for (auto& [start, end] : meetings) {
        if (start >= lastEnd) {                      // fits after the last meeting
            count++;
            lastEnd = end;
        }
    }
    cout << count << "\n";
    return 0;
}
