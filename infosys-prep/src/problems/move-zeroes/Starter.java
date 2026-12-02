/*
 * Move Zeroes to the End
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: the n numbers
 * Output:
 *   the numbers with every 0 moved to the end
 *   (the others keep their order), on one
 *   line, separated by spaces
 *
 * Limits: n <= 10^5, |number| <= 10^9
 *
 * Sample input:
 *   7
 *   0 1 0 3 12 0 5
 * Sample output:
 *   1 3 12 5 0 0 0
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the changed numbers.
    static int[] solve(int n, int[] numbers) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int[] moved = solve(n, numbers);
        StringBuilder output = new StringBuilder();
        for (int number : moved) {
            if (output.length() > 0) output.append(' ');
            output.append(number);
        }
        System.out.println(output);
    }
}
