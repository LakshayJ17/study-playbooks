import java.io.*;

public class Main {
    // the greatest common divisor: the biggest number that divides both
    static int gcd(int first, int second) { return second == 0 ? first : gcd(second, first % second); }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String text = br.readLine().trim();       // the string of letters

        // count[letter] = how many times this letter appears (a char is a number, 'a' = 97)
        int[] count = new int[256];
        for (char letter : text.toCharArray()) count[letter]++;

        // every piece needs the same share of each letter,
        // so the number of pieces must divide every count
        int pieces = 0;
        for (int times : count) {
            if (times > 0) pieces = gcd(pieces, times);   // gcd(0, times) = times
        }

        System.out.println(pieces);
    }
}
