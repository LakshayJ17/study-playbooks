// Brute force: check every number from left to right
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        long target = sc.nextLong();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        int answer = -1;                       // stays -1 if the target is not in the list
        for (int i = 0; i < n; i++) {
            if (numbers[i] == target) {
                answer = i;                    // found it: remember the position and stop
                break;
            }
        }
        System.out.println(answer);
    }
}
