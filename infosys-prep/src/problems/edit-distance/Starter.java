/*
 * Edit Distance
 *
 * Input:
 *   the words source and target, on one
 *   line or on two lines
 * Output:
 *   the fewest edits (insert, delete or
 *   replace one letter) to turn source
 *   into target
 *
 * Limits: each word has 1 to 1000
 *         lowercase letters
 *
 * Sample input:
 *   kitten sitting
 * Sample output:
 *   3
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(String source, String target) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // next() reads one word, so this works on
        // one line or on two lines
        String source = sc.next();
        String target = sc.next();

        System.out.println(solve(source, target));
    }
}
