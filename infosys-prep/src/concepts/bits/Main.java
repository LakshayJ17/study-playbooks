import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());   // how many numbers
        long[] nums = new long[n];                   // the numbers, each 0 or more
        for (int i = 0; i < n; i++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
            nums[i] = Long.parseLong(st.nextToken());
        }

        StringBuilder output = new StringBuilder();   // all output lines, printed together at the end
        long totalXor = 0;                     // the XOR of every number seen so far
        for (long num : nums) {
            String binary = Long.toBinaryString(num);   // gives "101" for 5 (no "0b" in front)

            // count the 1s: switch off the lowest 1 again and again until nothing is left
            int ones = 0;
            long remaining = num;              // a copy, because the loop wipes it out
            while (remaining > 0) {
                remaining &= remaining - 1;    // switches off the lowest 1 of remaining
                ones++;
            }

            boolean powerOfTwo = num > 0 && (num & (num - 1)) == 0;   // exactly one switch is on (brackets matter in Java)
            output.append(num).append(' ').append(binary).append(' ').append(ones)
                  .append(' ').append(powerOfTwo ? "YES" : "NO").append('\n');
            totalXor ^= num;                   // equal numbers cancel each other
        }
        output.append("XOR ").append(totalXor);
        System.out.println(output);
    }
}
