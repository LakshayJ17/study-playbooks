#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    cin >> s;

    // pass 1: count every character (256 slots cover all ASCII characters)
    int count[256] = {0};
    for (unsigned char ch : s) count[ch]++;

    // pass 2: the first character (in word order) with count 1 wins
    for (unsigned char ch : s) {
        if (count[ch] == 1) {
            cout << (char)ch << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
