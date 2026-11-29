#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long energy;
    int n;
    cin >> energy >> n;
    vector<long long> drain(n);
    for (int i = 0; i < n; i++) cin >> drain[i];

    // strongest exercises first: each one removes the most energy
    sort(drain.rbegin(), drain.rend());

    int count = 0;
    for (long long d : drain) {
        for (int t = 0; t < 2; t++) {   // each exercise can be done at most twice
            energy -= d;
            count++;
            if (energy <= 0) {          // tired: done
                cout << count << "\n";
                return 0;
            }
        }
    }
    cout << -1 << "\n";                 // used everything twice and still not tired
    return 0;
}
