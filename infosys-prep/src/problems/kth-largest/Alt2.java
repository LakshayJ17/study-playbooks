import java.util.*;

public class Main {
    // Another way: quickselect; split around a random pivot and keep only the side that holds place n - k.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        Random rng = new Random();
        int target = n - k;                  // in sorted order (smallest first) the answer would sit at place target
        int lo = 0, hi = n - 1;              // the answer is somewhere in a[lo..hi]
        while (true) {
            int pivot = a[lo + rng.nextInt(hi - lo + 1)];
            // split a[lo..hi] into three parts: < pivot (lo..lt-1), == pivot (lt..gt), > pivot (gt+1..hi)
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (a[i] < pivot) {
                    int t = a[lt]; a[lt] = a[i]; a[i] = t;
                    lt++;
                    i++;
                } else if (a[i] > pivot) {
                    int t = a[i]; a[i] = a[gt]; a[gt] = t;
                    gt--;
                } else {
                    i++;
                }
            }
            if (target < lt) hi = lt - 1;            // the answer is among the smaller numbers
            else if (target > gt) lo = gt + 1;       // the answer is among the bigger numbers
            else {                                   // place target holds a copy of the pivot
                System.out.println(pivot);
                return;
            }
        }
    }
}
