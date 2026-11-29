import java.util.*;

public class Main {
    // Another way: two passes. Pass 1 finds the largest; pass 2 finds the largest value below it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // pass 1: find the largest value
        int first = -1;
        for (int x : a) {
            if (x > first) first = x;
        }

        // pass 2: the largest value that is strictly smaller than first
        int second = -1;
        for (int x : a) {
            if (x < first && x > second) second = x;
        }
        System.out.println(second);
    }
}
