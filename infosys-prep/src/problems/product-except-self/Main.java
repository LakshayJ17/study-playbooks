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
        int n = Integer.parseInt(next());        // n = how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = Integer.parseInt(next());
        }

        // before[i] = product of all the numbers BEFORE position i (1 if nothing is before it)
        long[] before = new long[n];             // long: a product can pass 2 * 10^9 quickly
        before[0] = 1;
        for (int i = 1; i < n; i++) before[i] = before[i - 1] * numbers[i - 1];

        // after[i] = product of all the numbers AFTER position i (1 if nothing is after it)
        long[] after = new long[n];
        after[n - 1] = 1;
        for (int i = n - 2; i >= 0; i--) after[i] = after[i + 1] * numbers[i + 1];

        long[] answer = new long[n];
        StringBuilder output = new StringBuilder();
        for (int i = 0; i < n; i++) {
            answer[i] = before[i] * after[i];    // (everything before i) times (everything after i)
            if (i > 0) output.append(' ');
            output.append(answer[i]);
        }
        System.out.println(output);
    }
}
