import java.util.*;

public class Main {
    // Another way: XOR all of 1..n and all the given numbers; every pair cancels and only the missing number is left.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n - 1];                 // the n - 1 numbers we were given
        for (int i = 0; i < n - 1; i++) a[i] = sc.nextInt();

        int xor = 0;
        for (int v = 1; v <= n; v++) {            // mix in every number from 1 to n
            xor ^= v;
        }
        for (int x : a) {                         // mix in every number we got: each one cancels its twin from 1..n
            xor ^= x;
        }

        System.out.println(xor);                  // only the missing number has no twin, so it is what is left
    }
}
