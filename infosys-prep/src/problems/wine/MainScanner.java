import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        long carry = 0;   // net bottles the houses so far still need (+) or have extra (-)
        long work = 0;
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            carry += x;
            work += Math.abs(carry);   // this many bottles must cross the gap to the right
        }
        System.out.println(work);
    }
}
