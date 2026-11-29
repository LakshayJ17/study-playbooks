import java.util.*;

public class Main {
    // Another way: Boyer-Moore voting (each different value cancels one vote), then one pass to check the candidate.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int candidate = -1, votes = 0;
        for (int x : a) {
            if (votes == 0) candidate = x;      // nobody is ahead: x becomes the candidate
            if (x == candidate) votes++;
            else votes--;
        }

        // the vote only finds the majority IF there is one, so count the candidate to be sure
        int total = 0;
        for (int x : a) {
            if (x == candidate) total++;
        }
        System.out.println(total > n / 2 ? candidate : -1);
    }
}
