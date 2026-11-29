import java.util.*;

public class Main {
    // Another way: sort the numbers (smallest first); the k-th biggest then sits at place n - k.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        Arrays.sort(a);                    // smallest first, so the biggest is at place n-1
        System.out.println(a[n - k]);      // the 1st biggest is at n-1, the 2nd at n-2, ..., the k-th at n-k
    }
}
