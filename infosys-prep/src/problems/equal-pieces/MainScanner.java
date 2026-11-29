import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    static int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();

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
