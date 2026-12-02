import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;   // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken(); numbers[i] = (long) in.nval;
        }

        long evenSum = 0;   // the total at positions 0, 2, 4, ...
        long oddSum = 0;    // the total at positions 1, 3, 5, ...  (long: the totals can pass 2 * 10^9)
        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) evenSum += numbers[i];   // remainder 0 when divided by 2: an even position
            else oddSum += numbers[i];
        }
        System.out.println(evenSum - oddSum);
    }
}
