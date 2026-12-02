/*
 * Largest Number from an Array
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n whole numbers, 0 or more
 * Output:
 *   the largest number you can make by
 *   gluing them together in some order
 *   (print just 0 if it is all zeros)
 *
 * Limits: numbers from 0 to 10^9; the
 *         answer can have thousands of
 *         digits
 *
 * Sample input:
 *   5
 *   3 30 34 5 9
 * Sample output:
 *   9534330
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The numbers are read as text, and the answer
    // is text too (it is too long for any number).
    static String solve(int n, String[] numbers) {
        // your code here

        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] numbers = new String[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.next();
        }

        System.out.println(solve(n, numbers));
    }
}
