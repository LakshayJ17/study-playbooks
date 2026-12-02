// Brute force: try every start day, move the end day right with a running total
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many days
        long target = sc.nextLong();
        long[] profits = new long[n];          // the profit of each day (a loss is negative)
        for (int i = 0; i < n; i++) {
            profits[i] = sc.nextLong();
        }

        long count = 0;
        for (int i = 0; i < n; i++) {          // i = position of the start day
            long total = 0;                    // total of days i..j (can reach 10^14, so long)
            for (int j = i; j < n; j++) {      // j = position of the end day
                total += profits[j];
                if (total == target) count++;
            }
        }

        System.out.println(count);
    }
}
