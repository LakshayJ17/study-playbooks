// Brute force: for each position, compare its number with every number to its right.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextLong();

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {             // judge every position, left to right
            boolean isLeader = true;
            for (int j = i + 1; j < n; j++) {     // compare with every number to its right
                if (numbers[j] >= numbers[i]) {   // an equal or bigger number to the right stops it
                    isLeader = false;
                    break;
                }
            }
            if (isLeader) {
                if (out.length() > 0) out.append(' ');
                out.append(numbers[i]);
            }
        }
        System.out.println(out);                  // already in the row's order
    }
}
