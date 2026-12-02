import java.util.*;

public class Main {
    // Another way: keep every number so far in one sorted list; insert each new number at the position binary search finds.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                                  // how many numbers arrive
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        ArrayList<Integer> seen = new ArrayList<>();           // every number so far, always kept in sorted order
        StringBuilder medians = new StringBuilder();
        for (int number : numbers) {
            int position = Collections.binarySearch(seen, number);   // where it is, or (-(insert position) - 1) if it is not there
            if (position < 0) position = -position - 1;
            seen.add(position, number);                        // the bigger numbers slide one position right
            int count = seen.size();
            double median;
            if (count % 2 == 1) median = seen.get(count / 2);                                      // odd count: the one in the middle
            else median = ((long) seen.get(count / 2 - 1) + seen.get(count / 2)) / 2.0;          // even count: the two in the middle
            if (medians.length() > 0) medians.append(' ');
            medians.append(String.format(Locale.US, "%.1f", median));
        }
        System.out.println(medians);
    }
}
