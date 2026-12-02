import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int rows = Integer.parseInt(st.nextToken());
        int cols = Integer.parseInt(st.nextToken());
        char[][] grid = new char[rows][];        // grid[row][col] is '1' (land) or '0' (water)
        for (int row = 0; row < rows; row++) {
            String line = br.readLine().trim();
            while (line.isEmpty()) line = br.readLine().trim();   // skip blank lines
            grid[row] = line.toCharArray();
        }

        int[][] moves = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};   // up, down, left, right
        int islands = 0;

        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (grid[row][col] != '1') continue;
                islands++;                    // new, unvisited land: a new island
                grid[row][col] = '0';         // sink it so we never count it again
                ArrayDeque<int[]> queue = new ArrayDeque<>();
                queue.add(new int[]{row, col});
                while (!queue.isEmpty()) {
                    int[] cell = queue.poll();               // the cell we take out of the queue
                    for (int[] move : moves) {
                        int nextRow = cell[0] + move[0], nextCol = cell[1] + move[1];
                        if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols
                                && grid[nextRow][nextCol] == '1') {
                            grid[nextRow][nextCol] = '0';    // mark when adding, not when removing
                            queue.add(new int[]{nextRow, nextCol});
                        }
                    }
                }
            }
        }
        System.out.println(islands);
    }
}
