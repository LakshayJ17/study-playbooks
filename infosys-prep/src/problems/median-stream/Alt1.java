import java.util.*;

public class Main {
    // Another way: keep every number so far in one sorted list; insert each new number at its place found by binary search.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ArrayList<Integer> seen = new ArrayList<>();           // every number so far, always kept in sorted order
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            int x = sc.nextInt();
            int pos = Collections.binarySearch(seen, x);       // where x is, or (-(insert place) - 1) if it is not there
            if (pos < 0) pos = -pos - 1;
            seen.add(pos, x);                                  // the bigger numbers slide one place right
            int k = seen.size();
            double median;
            if (k % 2 == 1) median = seen.get(k / 2);                                  // odd count: the one in the middle
            else median = ((long) seen.get(k / 2 - 1) + seen.get(k / 2)) / 2.0;       // even count: the two in the middle
            if (t > 0) out.append(' ');
            out.append(String.format(Locale.US, "%.1f", median));
        }
        System.out.println(out);
    }
}
