// Brute force: give each land cell its own label and let the smallest label spread until nothing changes.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        char[][] grid = new char[rows][];
        for (int row = 0; row < rows; row++) grid[row] = sc.next().toCharArray();

        int[][] moves = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};   // up, down, left, right

        // every land cell starts with its own label row * cols + col; water gets -1
        int[][] labels = new int[rows][cols];
        for (int row = 0; row < rows; row++)
            for (int col = 0; col < cols; col++)
                labels[row][col] = grid[row][col] == '1' ? row * cols + col : -1;

        boolean changed = true;
        while (changed) {                    // repeat whole passes until nothing changes
            changed = false;
            for (int row = 0; row < rows; row++) {
                for (int col = 0; col < cols; col++) {
                    if (labels[row][col] == -1) continue;
                    for (int[] move : moves) {        // take the smallest label of a land neighbour
                        int nextRow = row + move[0], nextCol = col + move[1];
                        if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols) {
                            int near = labels[nextRow][nextCol];
                            if (near != -1 && near < labels[row][col]) {
                                labels[row][col] = near;
                                changed = true;
                            }
                        }
                    }
                }
            }
        }

        // now every island shares one label: count the different labels
        HashSet<Integer> different = new HashSet<>();
        for (int row = 0; row < rows; row++)
            for (int col = 0; col < cols; col++)
                if (labels[row][col] != -1) different.add(labels[row][col]);
        System.out.println(different.size());
    }
}
