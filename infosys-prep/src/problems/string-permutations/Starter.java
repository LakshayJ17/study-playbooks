/*
 * Permutations of a String
 *
 * Input:
 *   line 1: s   (lowercase letters,
 *               letters may repeat)
 * Output:
 *   every different word made by arranging
 *   all the letters, each once, in
 *   dictionary order, one per line
 *
 * Limits: 1 <= length of s <= 8
 *
 * Sample input:
 *   aab
 * Sample output:
 *   aab
 *   aba
 *   baa
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the words in the order to print.
    static List<String> solve(String s) {
        // your code here

        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();

        List<String> ans = solve(s);
        StringBuilder out = new StringBuilder();
        for (String w : ans) {
            out.append(w).append('\n');
        }
        System.out.print(out);
    }
}
