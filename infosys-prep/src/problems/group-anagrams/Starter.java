/*
 * Group the Anagrams
 *
 * Input:
 *   line 1: n   (how many words)
 *   then n words, lowercase, on one
 *   line or one per line
 * Output:
 *   one group of anagrams per line,
 *   words separated by spaces; groups
 *   in the order their first word comes,
 *   words in input order, repeats kept
 *
 * Limits: 1 <= n <= 10^5,
 *         each word has 1 to 20 letters
 *
 * Sample input:
 *   6
 *   eat tea tan ate nat bat
 * Sample output:
 *   eat tea ate
 *   tan nat
 *   bat
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the groups; each group is a list
    // of words.
    static List<List<String>> solve(int n, String[] words) {
        // your code here

        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }

        List<List<String>> groups = solve(n, words);
        StringBuilder out = new StringBuilder();
        for (List<String> group : groups) {
            out.append(String.join(" ", group)).append("\n");
        }
        System.out.print(out);
    }
}
