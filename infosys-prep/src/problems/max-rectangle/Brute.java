// Brute force: try every rectangle and check that all its cells are 1.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt(), cols = sc.nextInt();
        int[][] grid = new int[rows][cols];
        for (int row = 0; row < rows; row++)
            for (int col = 0; col < cols; col++) grid[row][col] = sc.nextInt();

        int best = 0;
        // a rectangle = top row, bottom row, left column, right column
        for (int top = 0; top < rows; top++)
            for (int bottom = top; bottom < rows; bottom++)
                for (int left = 0; left < cols; left++)
                    for (int right = left; right < cols; right++) {
                        boolean allOnes = true;
                        for (int row = top; row <= bottom; row++)          // check every cell inside it
                            for (int col = left; col <= right; col++)
                                if (grid[row][col] == 0) allOnes = false;
                        if (allOnes) best = Math.max(best, (bottom - top + 1) * (right - left + 1));
                    }
        System.out.println(best);
    }
}
