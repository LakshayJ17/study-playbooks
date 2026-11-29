#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    unordered_map<long long, int> count;  // value -> how many times seen
    vector<long long> order;              // values in first-appearance order
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (count.find(x) == count.end()) {
            count[x] = 0;
            order.push_back(x);
        }
        count[x]++;
    }

    for (long long x : order) cout << x << " " << count[x] << "\n";
    return 0;
}
