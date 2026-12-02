// Brute force: after each new number, sort everything seen so far and read the middle.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers arrive
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        List<Long> seen = new ArrayList<>();   // every number so far, in arrival order
        StringBuilder medians = new StringBuilder();
        for (long number : numbers) {
            seen.add(number);
            List<Long> ordered = new ArrayList<>(seen);
            Collections.sort(ordered);                                    // sort everything seen so far, from scratch
            int count = ordered.size();
            double median;
            if (count % 2 == 1) median = ordered.get(count / 2);         // odd count: the middle number
            else median = (ordered.get(count / 2 - 1) + ordered.get(count / 2)) / 2.0;   // even count: the two middle numbers
            if (medians.length() > 0) medians.append(' ');
            medians.append(String.format(Locale.US, "%.1f", median));    // Locale.US: always a dot, never a comma
        }
        System.out.println(medians);
    }
}
