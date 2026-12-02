// Brute force: bubble each 0 one step right, again and again, until no 0 sits before a non-zero.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        boolean changed = true;
        while (changed) {                          // repeat whole passes until nothing moves
            changed = false;
            for (int i = 0; i < n - 1; i++) {
                if (a[i] == 0 && a[i + 1] != 0) {
                    a[i] = a[i + 1];               // the 0 steps one place to the right
                    a[i + 1] = 0;
                    changed = true;
                }
            }
        }

        StringBuilder out = new StringBuilder();   // build the whole line, then print once
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
