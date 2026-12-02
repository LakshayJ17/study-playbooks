import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;  // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            numbers[i] = (long) in.nval;
        }

        // (left & right) * 2 < (left | right) holds exactly when left and right have different highest bits.
        // So a valid chain is one where the bit length strictly increases.
        int[] best = new int[64];   // best[bits] = longest chain so far that ends with a number of this bit length

        for (long number : numbers) {
            int bits = 64 - Long.numberOfLeadingZeros(number);   // how many binary digits: 12 -> 4, 0 -> 0
            int chain = 1;
            for (int smaller = 0; smaller < bits; smaller++) {
                chain = Math.max(chain, best[smaller] + 1);       // extend a chain with a smaller bit length
            }
            best[bits] = Math.max(best[bits], chain);
        }

        int answer = 0;
        for (int length : best) answer = Math.max(answer, length);
        System.out.println(answer);
    }
}
