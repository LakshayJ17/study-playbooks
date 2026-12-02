import java.util.*;

public class Main {
    // Another way: two passes. Pass 1 finds the largest; pass 2 finds the largest value below it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        // pass 1: find the largest value
        int largest = -1;
        for (int number : numbers) {
            if (number > largest) largest = number;
        }

        // pass 2: the largest value that is strictly smaller than largest
        int second = -1;
        for (int number : numbers) {
            if (number < largest && number > second) second = number;
        }
        System.out.println(second);
    }
}
