/*
 * Word Break
 *
 * Input:
 *   line 1: s   (a word with no spaces)
 *   line 2: n   (dictionary size)
 *   line 3: the n dictionary words
 * Output:
 *   Yes if s can be cut so that every piece
 *   is a dictionary word (words may repeat),
 *   otherwise No
 *
 * Limits: length of s <= 300, n <= 1000,
 *         words of 1 to 20 letters
 *
 * Sample input:
 *   sandwich
 *   3
 *   san sand wich
 * Sample output:
 *   Yes
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static boolean solve(String s, int n, String[] words) {
        // your code here

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }

        if (solve(s, n, words)) {
            System.out.println("Yes");
        } else {
            System.out.println("No");
        }
    }
}
