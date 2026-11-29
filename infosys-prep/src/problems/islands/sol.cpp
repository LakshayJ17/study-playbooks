#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int R, C;
    cin >> R >> C;
    vector<string> grid(R);
    for (int r = 0; r < R; r++) cin >> grid[r];

    int dr[4] = {-1, 1, 0, 0};   // up, down, left, right
    int dc[4] = {0, 0, -1, 1};
    int islands = 0;

    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] != '1') continue;
            islands++;                    // new, unvisited land: a new island
            grid[r][c] = '0';             // sink it so we never count it again
            queue<pair<int, int>> q;
            q.push({r, c});
            while (!q.empty()) {
                auto [cr, cc] = q.front();
                q.pop();
                for (int k = 0; k < 4; k++) {
                    int nr = cr + dr[k], nc = cc + dc[k];
                    if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == '1') {
                        grid[nr][nc] = '0';   // mark when adding, not when removing
                        q.push({nr, nc});
                    }
                }
            }
        }
    }
    cout << islands << "\n";
    return 0;
}
