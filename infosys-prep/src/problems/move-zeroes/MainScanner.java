import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int w = 0;                             // the next place that should receive a non-zero number
        for (int i = 0; i < n; i++) {
            if (a[i] != 0) {
                int t = a[w];                  // swap a[w] and a[i]: the non-zero moves down to place w,
                a[w] = a[i];                   // the zero at w moves up to i
                a[i] = t;
                w++;                           // places 0 .. w-1 now hold the non-zeros, in their old order
            }
        }

        StringBuilder out = new StringBuilder();   // build the whole line, then print once (fast)
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
