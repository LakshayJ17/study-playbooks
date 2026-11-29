#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    cin >> s;

    // count how many times each letter appears
    vector<int> count(256, 0);
    for (unsigned char ch : s) count[ch]++;

    // every piece needs the same share of each letter,
    // so the number of pieces must divide every count
    int pieces = 0;
    for (int c : count)
        if (c > 0) pieces = gcd(pieces, c);   // std::gcd (C++17); gcd(0, c) = c

    cout << pieces << "\n";
    return 0;
}
