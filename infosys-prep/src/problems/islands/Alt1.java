import java.util.*;

public class Main {
    // Another way: union-find. Every land cell starts as its own island; touching cells merge, and each merge removes one.
    static int[] parent;

    static int find(int cell) {                  // the leader of this cell's group
        while (parent[cell] != cell) {
            parent[cell] = parent[parent[cell]]; // skip a level, so later searches are shorter
            cell = parent[cell];
        }
        return cell;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        char[][] grid = new char[rows][];
        for (int row = 0; row < rows; row++) grid[row] = sc.next().toCharArray();   // one row such as 11000

        // cell (row, col) gets the number row * cols + col; every cell starts as its own group
        parent = new int[rows * cols];
        for (int cell = 0; cell < rows * cols; cell++) parent[cell] = cell;

        int islands = 0;
        int[][] earlier = {{-1, 0}, {0, -1}};    // the cell above and the cell on the left
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (grid[row][col] != '1') continue;
                islands++;                       // count this land cell as a new island for now
                // join it with the land above and on the left; both were scanned already
                for (int[] move : earlier) {
                    int nextRow = row + move[0], nextCol = col + move[1];
                    if (nextRow >= 0 && nextCol >= 0 && grid[nextRow][nextCol] == '1') {
                        int leader = find(row * cols + col);           // leader of this cell's group
                        int other = find(nextRow * cols + nextCol);    // leader of the neighbour's group
                        if (leader != other) {   // two different islands touch here
                            parent[leader] = other;   // merge them into one group
                            islands--;
                        }
                    }
                }
            }
        }
        System.out.println(islands);
    }
}
