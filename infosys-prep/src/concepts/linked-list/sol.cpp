#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;                    // address of the next node (nullptr = end of the list)
    Node(int v) : val(v), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    // build the list, keeping a tail pointer so each append is O(1)
    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        Node* node = new Node(v);
        if (head == nullptr) { head = tail = node; }
        else { tail->next = node; tail = node; }
    }

    // reverse: save next, flip the arrow, step forward
    Node* prev = nullptr;
    Node* cur = head;
    while (cur != nullptr) {
        Node* nxt = cur->next;     // 1. remember the rest of the list
        cur->next = prev;          // 2. turn this node's arrow back
        prev = cur;                // 3. move both pointers one step
        cur = nxt;
    }
    head = prev;                   // the old last node is the new head

    bool first = true;
    for (Node* p = head; p != nullptr; p = p->next) {
        if (!first) cout << ' ';
        cout << p->val;
        first = false;
    }
    cout << "\n";
    return 0;
}
