import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static String next() throws IOException {   // the next word of the input, whatever line it is on
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        String s = next();
        String t = next();

        if (s.length() != t.length()) {
            System.out.println("NO");            // different lengths can never use the same letters
            return;
        }

        int[] count = new int[26];               // count[0] is for 'a', count[1] for 'b', ..., count[25] for 'z'
        for (char ch : s.toCharArray()) count[ch - 'a']++;   // s puts its letters in
        for (char ch : t.toCharArray()) count[ch - 'a']--;   // t takes its letters out

        for (int c : count) {
            if (c != 0) {
                System.out.println("NO");        // some letter appears a different number of times
                return;
            }
        }
        System.out.println("YES");
    }
}
