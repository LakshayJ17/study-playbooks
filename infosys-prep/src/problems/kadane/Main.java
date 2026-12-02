import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;  // how many numbers
        long[] numbers = new long[n];           // long: totals can reach 10^14
        for (int i = 0; i < n; i++) { in.nextToken(); numbers[i] = (long) in.nval; }

        long endingHere = numbers[0];   // best total of a block that ends at the current number
        long best = numbers[0];         // best total seen anywhere so far
        for (int i = 1; i < n; i++) {   // numbers[0] is already used, so start at the second number
            long number = numbers[i];
            // either extend the previous block or start a new block at this number
            endingHere = Math.max(number, endingHere + number);
            best = Math.max(best, endingHere);
        }
        System.out.println(best);
    }
}
