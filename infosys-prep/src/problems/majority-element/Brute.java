// Brute force: for each number, count its copies by scanning the whole list.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();

        int answer = -1;
        for (int number : numbers) {             // each number is a possible answer
            int total = 0;
            for (int other : numbers) {          // count its copies by scanning the whole list
                if (other == number) total++;
            }
            if (total > n / 2) {                 // more than half: with n = 7, n / 2 = 3, so 4 or more
                answer = number;
                break;
            }
        }
        System.out.println(answer);
    }
}
