// Brute force: for each position i, multiply all the other numbers together
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                    // n = how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        long[] answer = new long[n];             // long: the answers can pass the int limit
        for (int i = 0; i < n; i++) {
            long product = 1;
            for (int j = 0; j < n; j++) {
                if (j != i) product *= numbers[j];   // skip the number at position i itself
            }
            answer[i] = product;
        }

        StringBuilder output = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) output.append(' ');
            output.append(answer[i]);
        }
        System.out.println(output);
    }
}
