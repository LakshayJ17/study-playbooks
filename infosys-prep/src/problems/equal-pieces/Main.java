import java.io.*;
import java.util.*;

public class Main {
    static int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();

        // count how many times each letter appears
        int[] count = new int[256];
        for (char ch : s.toCharArray()) count[ch]++;

        // every piece needs the same share of each letter,
        // so the number of pieces must divide every count
        int pieces = 0;
        for (int c : count) if (c > 0) pieces = gcd(pieces, c);   // gcd(0, c) = c

        System.out.println(pieces);
    }
}
