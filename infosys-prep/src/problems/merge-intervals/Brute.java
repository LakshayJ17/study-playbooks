// Brute force: join any two bookings that overlap or touch, and repeat until no pair joins.
import java.util.*;

public class Main {
    // return the positions {i, j} of two bookings that overlap or touch, or null
    static int[] findPair(List<int[]> bookings) {
        for (int i = 0; i < bookings.size(); i++) {
            for (int j = i + 1; j < bookings.size(); j++) {
                int[] first = bookings.get(i), second = bookings.get(j);
                if (first[0] <= second[1] && second[0] <= first[1]) return new int[]{i, j};   // each starts before the other ends
            }
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                          // how many bookings
        List<int[]> bookings = new ArrayList<>();      // each item is {start, end}
        for (int i = 0; i < n; i++) {
            int start = sc.nextInt(), end = sc.nextInt();
            bookings.add(new int[]{start, end});
        }

        while (true) {                                 // keep joining pairs until no pair joins
            int[] pair = findPair(bookings);
            if (pair == null) break;
            int[] first = bookings.get(pair[0]), second = bookings.get(pair[1]);
            bookings.set(pair[0], new int[]{Math.min(first[0], second[0]), Math.max(first[1], second[1])});   // one bigger booking covers both
            bookings.remove(pair[1]);
        }

        bookings.sort(Comparator.comparingInt(booking -> booking[0]));   // print the blocks in order of start time
        StringBuilder output = new StringBuilder();
        for (int[] block : bookings) output.append(block[0]).append(' ').append(block[1]).append('\n');
        System.out.print(output);
    }
}
