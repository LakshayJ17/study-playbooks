import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');   // one line or two
        StringTokenizer st = new StringTokenizer(all.toString());
        String first = st.nextToken();
        String second = st.nextToken();
        int m = first.length(), n = second.length();   // how many letters in each string

        // longest[i][j] = length of the longest common subsequence of
        // the first i letters of first and the first j letters of second.
        int[][] longest = new int[m + 1][n + 1];   // row 0 and column 0 stay 0
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (first.charAt(i - 1) == second.charAt(j - 1)) {          // the last letters match
                    longest[i][j] = longest[i - 1][j - 1] + 1;              // up-left + 1
                } else {
                    longest[i][j] = Math.max(longest[i - 1][j], longest[i][j - 1]);   // bigger of up and left
                }
            }
        }
        System.out.println(longest[m][n]);
    }
}
