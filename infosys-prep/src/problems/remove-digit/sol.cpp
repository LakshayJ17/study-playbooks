#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string num;
    char d;
    cin >> num >> d;

    int removeAt = -1;
    for (int i = 0; i < (int)num.size(); i++) {
        if (num[i] == d) {
            removeAt = i;                                           // remember the latest d seen
            if (i + 1 < (int)num.size() && num[i + 1] > d) break;   // a bigger digit moves up
        }
    }
    cout << num.substr(0, removeAt) + num.substr(removeAt + 1) << "\n";
    return 0;
}
