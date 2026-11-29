#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int R, C;
    cin >> R >> C;
    vector<string> grid(R);
    for (int r = 0; r < R; r++) cin >> grid[r];

    // find the start S and the end E
    int sr = 0, sc = 0, er = 0, ec = 0;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 'S') { sr = r; sc = c; }
            else if (grid[r][c] == 'E') { er = r; ec = c; }
        }

    vector<vector<int>> dist(R, vector<int>(C, -1));   // -1 means "not visited yet"
    dist[sr][sc] = 0;
    queue<pair<int, int>> q;
    q.push({sr, sc});
    int dr[4] = {-1, 1, 0, 0};                          // up, down, left, right
    int dc[4] = {0, 0, -1, 1};

    while (!q.empty()) {
        auto [r, c] = q.front();                        // oldest cell first: that is BFS
        q.pop();
        if (r == er && c == ec) break;                  // reached E with the fewest steps
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] != '#' && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;          // mark visited when we ADD it
                q.push({nr, nc});
            }
        }
    }
    cout << dist[er][ec] << "\n";                       // still -1 if E was never reached
    return 0;
}
