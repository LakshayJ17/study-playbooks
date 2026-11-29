import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();   // the word (no spaces inside)

        // pass 1: count every character (256 slots cover all ASCII characters)
        int[] count = new int[256];
        for (char ch : s.toCharArray()) count[ch]++;

        // pass 2: the first character (in word order) with count 1 wins
        for (char ch : s.toCharArray()) {
            if (count[ch] == 1) {
                System.out.println(ch);
                return;
            }
        }
        System.out.println(-1);
    }
}
