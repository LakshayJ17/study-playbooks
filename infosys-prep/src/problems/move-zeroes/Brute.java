// Brute force: bubble each 0 one step right, again and again, until no 0 sits before a non-zero.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        boolean changed = true;
        while (changed) {                          // repeat whole passes until nothing moves
            changed = false;
            for (int i = 0; i < n - 1; i++) {
                if (numbers[i] == 0 && numbers[i + 1] != 0) {
                    numbers[i] = numbers[i + 1];   // the 0 steps one position right
                    numbers[i + 1] = 0;
                    changed = true;
                }
            }
        }

        StringBuilder output = new StringBuilder();   // build the whole line, then print once
        for (int number : numbers) {
            if (output.length() > 0) output.append(' ');
            output.append(number);
        }
        System.out.println(output);
    }
}
