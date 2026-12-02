import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());   // n = how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // the numbers may be on the next line
            numbers[i] = Integer.parseInt(st.nextToken());
        }

        int total = 0;
        for (int number : numbers) total += number;
        if (total % 2 == 1) {
            System.out.println("No");         // an odd total cannot be cut into two equal whole halves
            return;
        }
        int half = total / 2;                 // one group must add up to exactly half

        // possible[amount] = true when some of the numbers seen so far add up to exactly amount
        boolean[] possible = new boolean[half + 1];
        possible[0] = true;                   // pick no numbers: the sum is 0
        for (int number : numbers) {
            // walk amount DOWNWARDS, so possible[amount - number] still means "without this number":
            // that way each number is used at most once
            for (int amount = half; amount >= number; amount--) {
                if (possible[amount - number]) {
                    possible[amount] = true;  // the group that made (amount - number), plus this number, makes amount
                }
            }
        }
        System.out.println(possible[half] ? "Yes" : "No");
    }
}
