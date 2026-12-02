/*
 * Remove a Digit to Maximise the Number
 *
 * Input:
 *   line 1: num d
 *     num = the number (digits 1 to 9)
 *     d   = a digit that appears in num
 * Output:
 *   the largest number left after removing
 *   exactly one copy of d
 *
 * Limits: num has 2 to 100 digits
 *
 * Sample input:
 *   123 3
 * Sample output:
 *   12
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // num can have 100 digits, so it is a String.
    static String solve(String num, char d) {
        // your code here

        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String num = sc.next();
        char d = sc.next().charAt(0);

        System.out.println(solve(num, d));
    }
}
