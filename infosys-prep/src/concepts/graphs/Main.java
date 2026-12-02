import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int rows = Integer.parseInt(st.nextToken()), cols = Integer.parseInt(st.nextToken());   // the grid size
        char[][] grid = new char[rows][];
        for (int row = 0; row < rows; row++) {
            grid[row] = br.readLine().trim().toCharArray();   // each row is a line like "S..#"
        }

        // find the start S and the end E
        int startRow = 0, startCol = 0, endRow = 0, endCol = 0;
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (grid[row][col] == 'S') { startRow = row; startCol = col; }
                else if (grid[row][col] == 'E') { endRow = row; endCol = col; }
            }
        }

        // steps[row][col] = the fewest steps from S to this cell; -1 means "not visited yet"
        int[][] steps = new int[rows][cols];
        for (int[] line : steps) Arrays.fill(line, -1);
        steps[startRow][startCol] = 0;
        ArrayDeque<int[]> queue = new ArrayDeque<>();        // cells {row, col} waiting to be explored, oldest first
        queue.add(new int[]{startRow, startCol});
        int[][] moves = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};  // {row change, column change}: up, down, left, right

        while (!queue.isEmpty()) {
            int[] cell = queue.poll();                       // oldest cell first: that is what makes it BFS
            int row = cell[0], col = cell[1];
            if (row == endRow && col == endCol) break;       // reached E with the fewest steps
            for (int[] move : moves) {
                int nextRow = row + move[0], nextCol = col + move[1];
                if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols) {     // inside the grid
                    if (grid[nextRow][nextCol] != '#' && steps[nextRow][nextCol] == -1) {  // open and not visited
                        steps[nextRow][nextCol] = steps[row][col] + 1;   // mark it visited the moment we ADD it
                        queue.add(new int[]{nextRow, nextCol});
                    }
                }
            }
        }
        System.out.println(steps[endRow][endCol]);           // still -1 if E was never reached
    }
}
