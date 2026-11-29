#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];

    int L = 0, R = n - 1;
    long long leftMax = 0, rightMax = 0;   // tallest wall seen so far from each side
    long long water = 0;
    while (L < R) {
        if (h[L] < h[R]) {
            // the right side has a taller wall, so the left side decides the level at L
            leftMax = max(leftMax, h[L]);
            water += leftMax - h[L];
            L++;
        } else {
            // the left side is at least as tall, so the right side decides the level at R
            rightMax = max(rightMax, h[R]);
            water += rightMax - h[R];
            R--;
        }
    }
    cout << water << "\n";
    return 0;
}
