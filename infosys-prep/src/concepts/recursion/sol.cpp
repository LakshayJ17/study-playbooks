#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> nums;
vector<int> path;   // numbers chosen on the current route

void solve(int i) {
    // base case: every number has been decided
    if (i == n) {
        cout << '{';
        for (int k = 0; k < (int)path.size(); k++) {
            if (k > 0) cout << ' ';
            cout << path[k];
        }
        cout << "}\n";
        return;
    }
    path.push_back(nums[i]);   // choice 1: take nums[i]
    solve(i + 1);              // explore everything after this choice
    path.pop_back();           // undo the choice (the backtrack)
    solve(i + 1);              // choice 2: leave nums[i]
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    nums.resize(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    solve(0);
    return 0;
}
