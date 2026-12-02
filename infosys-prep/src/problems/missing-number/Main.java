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
        int n = Integer.parseInt(next());         // the cards were numbered 1 to n
        int[] cards = new int[n - 1];             // the n - 1 cards that are left
        for (int i = 0; i < n - 1; i++) {
            cards[i] = Integer.parseInt(next());
        }

        long full = (long) n * (n + 1) / 2;       // 1 + 2 + ... + n: the total if no card were lost; long, it can pass 2 * 10^9
        long total = 0;                           // the total of the cards we have
        for (int card : cards) {
            total += card;
        }

        System.out.println(full - total);         // the gap between the two totals is the lost card
    }
}
