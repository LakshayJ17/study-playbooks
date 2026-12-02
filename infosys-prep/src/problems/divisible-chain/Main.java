import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 10000;   // the modulus reported for this problem; check your statement

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer("");
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());     // the largest value allowed
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // it may be on the next line
        int length = Integer.parseInt(st.nextToken());   // how many elements each array has

        // ways[value] = how many valid arrays of the current length END with this value
        long[] ways = new long[n + 1];
        for (int value = 1; value <= n; value++) ways[value] = 1;   // length 1: every single value is one array

        for (int step = 1; step < length; step++) {   // grow the arrays by one element, length - 1 times
            long[] newWays = new long[n + 1];
            for (int value = 1; value <= n; value++) {
                long count = ways[value];             // arrays that end with this value
                if (count == 0) continue;             // adding 0 changes nothing
                // the next element must be a multiple of value: value, 2*value, 3*value, ...
                for (int multiple = value; multiple <= n; multiple += value) {
                    newWays[multiple] = (newWays[multiple] + count) % MOD;
                }
            }
            ways = newWays;
        }

        long total = 0;                               // every array ends with some value
        for (long ending : ways) total = (total + ending) % MOD;
        System.out.println(total);
    }
}
