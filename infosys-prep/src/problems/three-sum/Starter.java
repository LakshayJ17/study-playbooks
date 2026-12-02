/*
 * Three Numbers That Add Up to Zero
 *
 * Input:
 *   line 1: n   (n = how many numbers)
 *   line 2: the n numbers
 * Output:
 *   line 1: how many triplets of three
 *           different positions add up to 0
 *           (the same three values count once)
 *   then one triplet per line,
 *   smallest number first, smallest triplet first
 *
 * Limits: 3 <= n <= 3000,
 *         -10^5 <= each number <= 10^5
 *
 * Sample input:
 *   7
 *   0 -2 1 -1 2 -2 3
 * Sample output:
 *   3
 *   -2 -1 3
 *   -2 0 2
 *   -1 0 1
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the triplets {first, second, third} in print order.
    static List<int[]> solve(int n, int[] numbers) {
        // your code here

        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        List<int[]> triplets = solve(n, numbers);
        StringBuilder lines = new StringBuilder();
        lines.append(triplets.size()).append('\n');
        for (int[] triplet : triplets) {
            lines.append(triplet[0]).append(' ');
            lines.append(triplet[1]).append(' ');
            lines.append(triplet[2]).append('\n');
        }
        System.out.print(lines);
    }
}
