import java.util.*;

public class Main {
    // Another way: counting. Count the 0s, 1s and 2s, then write them back in order.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int[] numbers = new int[n];            // each number is 0, 1 or 2
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        // pass 1: count[value] = how many times value (0, 1 or 2) appears
        int[] count = new int[3];
        for (int number : numbers) count[number]++;

        // pass 2: write count[0] zeros, then count[1] ones, then count[2] twos
        int position = 0;
        for (int value = 0; value < 3; value++) {
            for (int copy = 0; copy < count[value]; copy++) {
                numbers[position] = value;
                position++;
            }
        }

        StringBuilder output = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) output.append(' ');
            output.append(numbers[i]);
        }
        System.out.println(output);
    }
}
