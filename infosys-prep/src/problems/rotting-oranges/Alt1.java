import java.util.*;

public class Main {
    // Another way: no counting of queue levels. Each orange in the queue carries the minute it rotted;
    // the answer is the biggest minute.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        int[][] grid = new int[rows][cols];         // 0 = empty, 1 = fresh, 2 = rotten
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                grid[row][col] = sc.nextInt();
            }
        }

        int[][] steps = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};   // up, down, left, right

        ArrayDeque<int[]> queue = new ArrayDeque<>();   // each entry is {row, col, minute}
        int fresh = 0;
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (grid[row][col] == 2) queue.add(new int[]{row, col, 0});   // rotten at the start: minute 0
                else if (grid[row][col] == 1) fresh++;
            }
        }

        int minutes = 0;
        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            int row = cell[0], col = cell[1], minute = cell[2];   // this orange rotted at this minute
            for (int[] step : steps) {
                int nearRow = row + step[0], nearCol = col + step[1];
                if (nearRow >= 0 && nearRow < rows && nearCol >= 0 && nearCol < cols && grid[nearRow][nearCol] == 1) {
                    grid[nearRow][nearCol] = 2;         // its neighbour rots one minute later
                    fresh--;
                    queue.add(new int[]{nearRow, nearCol, minute + 1});
                    minutes = Math.max(minutes, minute + 1);
                }
            }
        }

        if (fresh > 0) System.out.println(-1);
        else System.out.println(minutes);
    }
}
