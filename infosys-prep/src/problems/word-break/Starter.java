/*
 * Word Break
 *
 * Input:
 *   line 1: text   (a long word with no spaces)
 *   line 2: n   (n = how many dictionary words)
 *   line 3: the n dictionary words
 * Output:
 *   Yes if text can be cut so every piece
 *   is a dictionary word (words may repeat),
 *   otherwise No
 *
 * Limits: length of text <= 300, n <= 1000,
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
    static boolean solve(String text, int n, String[] words) {
        // your code here

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.next();
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }

        if (solve(text, n, words)) {
            System.out.println("Yes");
        } else {
            System.out.println("No");
        }
    }
}
