// Brute force: print the top row, turn the rest a quarter turn anticlockwise, repeat
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt(), cols = sc.nextInt();     // the size of the grid
        int[][] grid = new int[rows][cols];
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++) grid[i][j] = sc.nextInt();

        StringBuilder order = new StringBuilder();
        while (grid.length > 0) {
            for (int number : grid[0]) order.append(number).append(' ');   // print the top row
            int rowsLeft = grid.length - 1;                      // rows left after throwing it away
            int width = grid[0].length;                          // numbers in each row
            int[][] turned = new int[rowsLeft == 0 ? 0 : width][rowsLeft];   // the rest, turned anticlockwise
            for (int j = width - 1; rowsLeft > 0 && j >= 0; j--)  // the right column becomes the new top row
                for (int i = 0; i < rowsLeft; i++)
                    turned[width - 1 - j][i] = grid[i + 1][j];
            grid = turned;
        }

        System.out.println(order.toString().trim());   // trim removes the space after the last number
    }
}
