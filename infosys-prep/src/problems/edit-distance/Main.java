import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String source = st.nextToken();
        if (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // the second word may be on the next line
        String target = st.nextToken();
        int m = source.length(), n = target.length();   // how many letters each word has

        // edits[i][j] = the fewest edits to turn the first i letters of source
        //               into the first j letters of target
        int[][] edits = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) edits[i][0] = i;   // delete all i letters to get an empty word
        for (int j = 0; j <= n; j++) edits[0][j] = j;   // insert all j letters into an empty word

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (source.charAt(i - 1) == target.charAt(j - 1)) {
                    edits[i][j] = edits[i - 1][j - 1];          // same last letter: no edit needed
                } else {
                    int replace = edits[i - 1][j - 1];          // replace the last letter of source with target's
                    int delete = edits[i - 1][j];               // delete the last letter of source
                    int insert = edits[i][j - 1];               // insert the last letter of target
                    edits[i][j] = 1 + Math.min(replace, Math.min(delete, insert));
                }
            }
        }
        System.out.println(edits[m][n]);
    }
}
