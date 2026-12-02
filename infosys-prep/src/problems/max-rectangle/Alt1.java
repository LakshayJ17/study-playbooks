import java.util.*;

public class Main {
    // Another way: for each column keep the bar height, and how far left (start) and right (end) that bar can stretch.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt(), cols = sc.nextInt();
        int[][] grid = new int[rows][cols];
        for (int row = 0; row < rows; row++)
            for (int col = 0; col < cols; col++) grid[row][col] = sc.nextInt();

        int[] heights = new int[cols];   // heights[col] = 1s standing one above another in this column, ending at the current row
        int[] start = new int[cols];     // start[col] = the first column a bar of height heights[col] can stretch to
        int[] end = new int[cols];       // end[col] = one past the last column it can stretch to
        Arrays.fill(end, cols);
        int best = 0;
        for (int row = 0; row < rows; row++) {
            int[] cells = grid[row];
            int runStart = 0;                          // first column of the current run of 1s in this row
            for (int col = 0; col < cols; col++) {
                if (cells[col] == 1) {
                    heights[col]++;
                    start[col] = Math.max(start[col], runStart);   // limited by the rows above AND by this row
                } else {
                    heights[col] = 0;
                    start[col] = 0;                    // no bar here, so no limit for the row below
                    runStart = col + 1;
                }
            }
            int runEnd = cols;                         // one past the last column of the current run, walking right to left
            for (int col = cols - 1; col >= 0; col--) {
                if (cells[col] == 1) {
                    end[col] = Math.min(end[col], runEnd);
                } else {
                    end[col] = cols;
                    runEnd = col;
                }
            }
            for (int col = 0; col < cols; col++) best = Math.max(best, heights[col] * (end[col] - start[col]));
        }
        System.out.println(best);
    }
}
