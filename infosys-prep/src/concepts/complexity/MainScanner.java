import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);   // reads the next number wherever it is, even on a new line
        int n = sc.nextInt();                  // how many numbers
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextLong();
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
