// Brute force: from each position, scan right for the first bigger number.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                    // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        long[] answer = new long[n];
        Arrays.fill(answer, -1);                 // -1 until we find a bigger number
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {    // scan to the right of position i
                if (numbers[j] > numbers[i]) {
                    answer[i] = numbers[j];      // the first bigger number: stop looking
                    break;
                }
            }
        }

        StringBuilder output = new StringBuilder();
        for (long value : answer) {
            if (output.length() > 0) output.append(' ');
            output.append(value);
        }
        System.out.println(output);
    }
}
