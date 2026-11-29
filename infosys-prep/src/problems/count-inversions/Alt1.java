import java.util.*;

public class Main {
    // Another way: walk left to right with a Fenwick tree, counting earlier numbers that are bigger than a[i].
    static int m;
    static int[] tree;                        // Fenwick tree: counts how many numbers of each rank we have seen

    static void add(int r) {                  // one more number with rank r
        while (r <= m) {
            tree[r] += 1;
            r += r & -r;
        }
    }

    static int query(int r) {                 // how many seen numbers have rank 1..r
        int total = 0;
        while (r > 0) {
            total += tree[r];
            r -= r & -r;
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int t = 0; t < n; t++) a[t] = sc.nextInt();

        // give each different value a rank 1, 2, 3, ... (smallest value = rank 1)
        int[] vals = Arrays.stream(a).distinct().sorted().toArray();
        m = vals.length;
        tree = new int[m + 1];

        long inv = 0;                         // up to about 5 * 10^9, too big for int
        for (int i = 0; i < n; i++) {         // walk left to right; i numbers are already in the tree
            int r = Arrays.binarySearch(vals, a[i]) + 1;
            int notBigger = query(r);         // earlier numbers that are <= a[i]
            inv += i - notBigger;             // the rest of the earlier numbers are bigger: inversions
            add(r);
        }
        System.out.println(inv);
    }
}
