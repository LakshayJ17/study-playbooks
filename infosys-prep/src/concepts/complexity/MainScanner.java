import java.io.*;
import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);   // reads the next number wherever it is, even on a new line
        int n = sc.nextInt();
        long total = 0;                       // long: the sum can pass 2 * 10^9
        for (int i = 0; i < n; i++) {
            total += sc.nextLong();           // one pass over the numbers: O(n)
        }

        // PrintWriter collects output and prints it in one go (much faster than many println calls)
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        out.println(total);
        out.flush();
    }
}
