import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int largest = -1;  // the largest value so far (-1 = none yet; every number is at least 1)
        int second = -1;   // the largest value that is SMALLER than largest (-1 = none yet)
        for (int number : numbers) {
            if (number > largest) {
                second = largest;      // the old largest becomes the runner-up
                largest = number;
            } else if (number < largest && number > second) {
                second = number;       // not a new largest, but a better runner-up
            }
            // number == largest: another copy of the largest, it changes nothing
        }
        System.out.println(second);
    }
}
