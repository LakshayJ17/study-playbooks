import java.util.*;

public class Main {
    // Another way: cut the list into blocks of k; a window = the tail of one block + the head of the next.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int[] pre = new int[n];     // pre[i] = max from the start of i's block up to i
        for (int i = 0; i < n; i++) {
            pre[i] = (i % k == 0) ? a[i] : Math.max(pre[i - 1], a[i]);
        }
        int[] suf = new int[n];     // suf[i] = max from i up to the end of i's block
        for (int i = n - 1; i >= 0; i--) {
            suf[i] = (i == n - 1 || (i + 1) % k == 0) ? a[i] : Math.max(suf[i + 1], a[i]);
        }

        StringBuilder out = new StringBuilder();
        for (int i = 0; i + k - 1 < n; i++) {
            if (i > 0) out.append(' ');
            out.append(Math.max(suf[i], pre[i + k - 1]));   // tail of one block, head of the next
        }
        System.out.println(out);
    }
}
