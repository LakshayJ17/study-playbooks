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
        int n = Integer.parseInt(next());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());

        int first = -1;    // the largest value so far (-1 = none yet; every number is at least 1)
        int second = -1;   // the largest value that is SMALLER than first (-1 = none yet)
        for (int x : a) {
            if (x > first) {
                second = first;    // the old largest becomes the runner-up
                first = x;
            } else if (x < first && x > second) {
                second = x;        // not a new largest, but a better runner-up
            }
            // x == first: another copy of the largest, it changes nothing
        }
        System.out.println(second);
    }
}
