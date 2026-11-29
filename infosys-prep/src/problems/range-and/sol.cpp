#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long L, R;
    cin >> L >> R;

    int shift = 0;
    // chop the last bit off both numbers until they become equal
    while (L < R) {
        L >>= 1;
        R >>= 1;
        shift++;
    }

    // what is left is the common prefix; pad it back with zeros
    cout << (L << shift) << "\n";
    return 0;
}
