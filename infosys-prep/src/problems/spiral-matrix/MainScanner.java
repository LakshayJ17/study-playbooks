import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt(), cols = sc.nextInt();     // the size of the grid
        int[][] grid = new int[rows][cols];
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++) grid[i][j] = sc.nextInt();

        int top = 0, bottom = rows - 1;           // the first and last row not printed yet
        int left = 0, right = cols - 1;           // the first and last column not printed yet
        StringBuilder order = new StringBuilder();   // the numbers in spiral order
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) order.append(grid[top][j]).append(' ');      // 1. top row, left to right
            top++;                                                                          // that row is done
            for (int i = top; i <= bottom; i++) order.append(grid[i][right]).append(' ');    // 2. right column, top to bottom
            right--;                                                                        // that column is done
            if (top <= bottom) {                  // 3. bottom row, right to left (only if a row is left)
                for (int j = right; j >= left; j--) order.append(grid[bottom][j]).append(' ');
                bottom--;
            }
            if (left <= right) {                  // 4. left column, bottom to top (only if a column is left)
                for (int i = bottom; i >= top; i--) order.append(grid[i][left]).append(' ');
                left++;
            }
        }

        System.out.println(order.toString().trim());   // trim removes the space after the last number
    }
}
