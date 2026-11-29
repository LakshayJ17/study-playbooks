#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<string> nums(n);
    for (auto& s : nums) cin >> s;   // keep them as strings

    // a goes first if a+b is bigger than b+a (strictly: never use >= here)
    sort(nums.begin(), nums.end(), [](const string& a, const string& b) {
        return a + b > b + a;
    });

    string result;
    for (auto& s : nums) result += s;

    if (result[0] == '0') result = "0";   // every number was 0
    cout << result << "\n";
    return 0;
}
