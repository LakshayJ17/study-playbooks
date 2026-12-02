import java.io.*;
import java.util.*;

public class Main {
    // BufferedReader + StringTokenizer is far faster than Scanner for big input
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st;

    // gives the next word of the input, reading a new line when the current one is used up
    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());      // how many numbers
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) {
            nums[i] = Long.parseLong(next());
        }

        long total = 0;                        // long: the sum can pass 2 * 10^9
        for (long num : nums) {                // one pass over the numbers: O(n)
            total += num;
        }

        // PrintWriter collects output and prints it in one go (much faster than many println calls)
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        out.println(total);
        out.flush();
    }
}
