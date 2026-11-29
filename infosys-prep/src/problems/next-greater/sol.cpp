#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    vector<long long> ans(n, -1);   // -1 until someone bigger shows up
    stack<int> st;                  // indexes still waiting for a bigger number
    for (int i = 0; i < n; i++) {
        // a[i] answers every smaller number waiting on top of the stack
        while (!st.empty() && a[st.top()] < a[i]) {
            ans[st.top()] = a[i];
            st.pop();
        }
        st.push(i);                 // now a[i] waits for its own answer
    }

    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << ans[i];
    }
    cout << "\n";
    return 0;
}
