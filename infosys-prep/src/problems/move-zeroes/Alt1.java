import java.util.*;

public class Main {
    // Another way: copy every non-zero down to position write (no swaps), then fill positions write .. n-1 with zeros.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int write = 0;                         // the next position that should receive a non-zero number
        for (int i = 0; i < n; i++) {          // pass 1: copy every non-zero down, keeping its order
            if (numbers[i] != 0) {
                numbers[write] = numbers[i];
                write++;
            }
        }

        for (int i = write; i < n; i++) {      // pass 2: every position after write-1 must hold a 0
            numbers[i] = 0;
        }

        StringBuilder output = new StringBuilder();
        for (int number : numbers) {
            if (output.length() > 0) output.append(' ');
            output.append(number);
        }
        System.out.println(output);
    }
}
