import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static String next() throws IOException {
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        String text = next();                      // the long word with no spaces
        int n = Integer.parseInt(next());          // how many dictionary words
        HashSet<String> words = new HashSet<>();   // answers "is this a dictionary word?" in one step
        for (int i = 0; i < n; i++) {
            words.add(next());
        }

        int m = text.length();               // how many letters in text
        // canCut[i] = true when the first i letters, text[0..i-1], can be cut into dictionary words
        boolean[] canCut = new boolean[m + 1];
        canCut[0] = true;                    // the empty start needs no words at all
        for (int i = 1; i <= m; i++) {
            for (int j = 0; j < i; j++) {    // j = where the LAST word of text[0..i-1] starts
                // text[0..j-1] must be cuttable, and text[j..i-1] must be one dictionary word
                if (canCut[j] && words.contains(text.substring(j, i))) {
                    canCut[i] = true;
                    break;                   // one way is enough
                }
            }
        }
        System.out.println(canCut[m] ? "Yes" : "No");
    }
}
