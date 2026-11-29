#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    cin >> s;

    stack<char> st;
    bool ok = true;

    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') {
            st.push(ch);                         // opener: wait for its partner
        } else {
            // the opener this closer needs
            char need = (ch == ')') ? '(' : (ch == ']') ? '[' : '{';
            if (st.empty() || st.top() != need) { ok = false; break; }
            st.pop();                            // matched pair, remove the opener
        }
    }
    // leftover openers were never closed
    if (!st.empty()) ok = false;
    cout << (ok ? "YES" : "NO") << "\n";
    return 0;
}
