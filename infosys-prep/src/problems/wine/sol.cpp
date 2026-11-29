#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    long long carry = 0;   // net bottles the houses so far still need (+) or have extra (-)
    long long work = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        carry += x;
        work += llabs(carry);   // this many bottles must cross the gap to the right
    }
    cout << work << "\n";
    return 0;
}
