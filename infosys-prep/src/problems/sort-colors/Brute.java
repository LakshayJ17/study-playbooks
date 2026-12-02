// Brute force: selection sort, putting the smallest remaining number into each position
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int[] numbers = new int[n];            // each number is 0, 1 or 2
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        for (int i = 0; i < n; i++) {
            int minAt = i;                     // position of the smallest number from i to the end
            for (int j = i + 1; j < n; j++) {
                if (numbers[j] < numbers[minAt]) minAt = j;
            }
            int saved = numbers[i];            // put that smallest number at position i
            numbers[i] = numbers[minAt];
            numbers[minAt] = saved;
        }

        StringBuilder output = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) output.append(' ');
            output.append(numbers[i]);
        }
        System.out.println(output);
    }
}
