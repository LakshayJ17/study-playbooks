import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) mat[i][j] = sc.nextInt();

        int top = 0, bottom = r - 1;              // the first and last row not printed yet
        int left = 0, right = c - 1;              // the first and last column not printed yet
        StringBuilder out = new StringBuilder();
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) out.append(mat[top][j]).append(' ');      // 1. top row, left to right
            top++;                                                                        // that row is done
            for (int i = top; i <= bottom; i++) out.append(mat[i][right]).append(' ');    // 2. right column, top to bottom
            right--;                                                                      // that column is done
            if (top <= bottom) {                  // 3. bottom row, right to left (only if a row is left)
                for (int j = right; j >= left; j--) out.append(mat[bottom][j]).append(' ');
                bottom--;
            }
            if (left <= right) {                  // 4. left column, bottom to top (only if a column is left)
                for (int i = bottom; i >= top; i--) out.append(mat[i][left]).append(' ');
                left++;
            }
        }

        System.out.println(out.toString().trim());   // trim removes the space after the last number
    }
}
