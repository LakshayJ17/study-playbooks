import java.util.*;

public class Main {
    // Another way: Boyer-Moore voting (each different number cancels one vote), then one pass to check the candidate.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();

        int candidate = -1, votes = 0;
        for (int number : numbers) {
            if (votes == 0) candidate = number;     // nobody is ahead: this number becomes the candidate
            if (number == candidate) votes++;
            else votes--;
        }

        // the vote only finds the majority IF there is one, so count the candidate to be sure
        int total = 0;
        for (int number : numbers) {
            if (number == candidate) total++;
        }
        System.out.println(total > n / 2 ? candidate : -1);
    }
}
