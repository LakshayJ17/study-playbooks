/*
 * Permutations of a String
 *
 * Input:
 *   line 1: word   (lowercase letters,
 *                  letters may repeat)
 * Output:
 *   every different word made by arranging
 *   all the letters, each once, in
 *   dictionary order, one per line
 *
 * Limits: 1 <= length of word <= 8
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
    static List<String> solve(String word) {
        // your code here

        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();

        List<String> words = solve(word);
        StringBuilder lines = new StringBuilder();
        for (String line : words) {
            lines.append(line).append('\n');
        }
        System.out.print(lines);
    }
}
