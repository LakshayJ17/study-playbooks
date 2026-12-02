// Brute force: sort, then walk back from the end past every copy of the largest
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        Arrays.sort(numbers);                  // smallest first, so the largest is at the end
        int largest = numbers[n - 1];
        int i = n - 1;                         // i = the position we are looking at, walking back
        while (i >= 0 && numbers[i] == largest) i--;   // a copy of the largest: step back
        int second = (i >= 0) ? numbers[i] : -1;       // fell off the start: every number equals the largest

        System.out.println(second);
    }
}
