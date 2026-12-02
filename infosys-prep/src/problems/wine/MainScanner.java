import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        long carry = 0;   // net bottles the houses so far still need (+) or have extra (-)
        long work = 0;
        for (int i = 0; i < n; i++) {
            long x = a[i];
            carry += x;
            work += Math.abs(carry);   // this many bottles must cross the gap to the right
        }
        System.out.println(work);
    }
}
