import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();

        if (s.length() != t.length()) {
            System.out.println("NO");            // different lengths can never use the same letters
            return;
        }

        int[] count = new int[26];               // count[0] is for 'a', count[1] for 'b', ..., count[25] for 'z'
        for (char ch : s.toCharArray()) count[ch - 'a']++;   // s puts its letters in
        for (char ch : t.toCharArray()) count[ch - 'a']--;   // t takes its letters out

        for (int c : count) {
            if (c != 0) {
                System.out.println("NO");        // some letter appears a different number of times
                return;
            }
        }
        System.out.println("YES");
    }
}
