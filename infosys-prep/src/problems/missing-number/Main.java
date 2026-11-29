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
        int[] a = new int[n - 1];                 // the n - 1 numbers we were given
        for (int i = 0; i < n - 1; i++) a[i] = Integer.parseInt(next());

        long full = (long) n * (n + 1) / 2;       // 1 + 2 + ... + n; long, because it can pass 2 * 10^9
        long have = 0;                            // the total of the numbers we actually got
        for (int x : a) {
            have += x;
        }

        System.out.println(full - have);          // the gap between the two totals is the missing number
    }
}
