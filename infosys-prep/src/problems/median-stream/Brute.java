// Brute force: after each new number, sort everything seen so far and read the middle.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Long> seen = new ArrayList<>();   // every number so far, in arrival order
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            long x = sc.nextLong();
            seen.add(x);
            List<Long> s = new ArrayList<>(seen);
            Collections.sort(s);                                   // sort everything seen so far, from scratch
            int k = s.size();
            double median;
            if (k % 2 == 1) median = s.get(k / 2);                 // odd count: the middle number
            else median = (s.get(k / 2 - 1) + s.get(k / 2)) / 2.0; // even count: the average of the two middle numbers
            if (t > 0) out.append(' ');
            out.append(String.format(Locale.US, "%.1f", median));  // Locale.US: always a dot, never a comma
        }
        System.out.println(out);
    }
}
