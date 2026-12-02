/*
 * Balanced Brackets
 *
 * Input:
 *   line 1: the string of brackets, made
 *           only of ( ) [ ] { }
 * Output:
 *   YES if the brackets are balanced,
 *   otherwise NO
 *
 * Limits: 1 to 10^5 characters
 *
 * Sample input:
 *   {()[()]}
 * Sample output:
 *   YES
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return true for YES, false for NO.
    static boolean solve(String brackets) {
        // your code here

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String brackets = sc.nextLine().trim();

        System.out.println(solve(brackets) ? "YES" : "NO");
    }
}
