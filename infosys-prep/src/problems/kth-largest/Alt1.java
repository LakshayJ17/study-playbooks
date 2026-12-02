import java.util.*;

public class Main {
    // Another way: sort the numbers (smallest first); the k-th biggest then sits at position n - k.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int k = sc.nextInt();                   // we want the k-th biggest
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();

        Arrays.sort(numbers);                   // smallest first, so the biggest is at position n-1
        System.out.println(numbers[n - k]);     // the 1st biggest is at n-1, the 2nd at n-2, ..., the k-th at n-k
    }
}
