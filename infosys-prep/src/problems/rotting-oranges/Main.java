import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int rows = (int) in.nval;
        in.nextToken();
        int cols = (int) in.nval;
        int[][] grid = new int[rows][cols];         // 0 = empty, 1 = fresh, 2 = rotten
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                in.nextToken();
                grid[row][col] = (int) in.nval;
            }
        }

        int[][] steps = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};   // up, down, left, right

        // every rotten orange goes into the queue first: they all start spreading at minute 0
        ArrayDeque<int[]> queue = new ArrayDeque<>();   // a line of cells: add at the back, take from the front
        int fresh = 0;                                  // how many fresh oranges are left
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (grid[row][col] == 2) queue.add(new int[]{row, col});
                else if (grid[row][col] == 1) fresh++;
            }
        }

        int minutes = 0;
        while (!queue.isEmpty() && fresh > 0) {
            minutes++;                                  // one more minute passes
            // spread only from the oranges that were rotten when this minute began
            int size = queue.size();                    // Python: len(queue), measured once
            for (int i = 0; i < size; i++) {
                int[] cell = queue.poll();
                int row = cell[0], col = cell[1];
                for (int[] step : steps) {
                    int nearRow = row + step[0], nearCol = col + step[1];   // a neighbour of (row, col)
                    if (nearRow >= 0 && nearRow < rows && nearCol >= 0 && nearCol < cols && grid[nearRow][nearCol] == 1) {
                        grid[nearRow][nearCol] = 2;     // it rots now; marked at once, so it joins the queue once
                        fresh--;
                        queue.add(new int[]{nearRow, nearCol});
                    }
                }
            }
        }

        if (fresh > 0) System.out.println(-1);          // some fresh orange can never be reached
        else System.out.println(minutes);
    }
}
