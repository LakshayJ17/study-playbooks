// Brute force: print the top row, turn the rest a quarter turn anticlockwise, repeat
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) mat[i][j] = sc.nextInt();

        StringBuilder out = new StringBuilder();
        while (mat.length > 0) {
            for (int x : mat[0]) out.append(x).append(' ');      // print the top row
            int rows = mat.length - 1;                           // rows left after throwing it away
            int cols = mat[0].length;
            int[][] turned = new int[rows == 0 ? 0 : cols][rows]; // the rest, turned anticlockwise
            for (int j = cols - 1; rows > 0 && j >= 0; j--)      // the right column becomes the new top row
                for (int i = 0; i < rows; i++)
                    turned[cols - 1 - j][i] = mat[i + 1][j];
            mat = turned;
        }

        System.out.println(out.toString().trim());   // trim removes the space after the last number
    }
}
