/*
 * Remove a Digit to Maximise the Number
 *
 * Input:
 *   line 1: number digit
 *     number = the number (digits 1 to 9)
 *     digit  = a digit that appears in number
 * Output:
 *   the largest number left after removing
 *   exactly one copy of digit
 *
 * Limits: number has 2 to 100 digits
 *
 * Sample input:
 *   1231 1
 * Sample output:
 *   231
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // number can have 100 digits, so it is a String.
    static String solve(String number, char digit) {
        // your code here

        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String number = sc.next();
        char digit = sc.next().charAt(0);

        System.out.println(solve(number, digit));
    }
}
