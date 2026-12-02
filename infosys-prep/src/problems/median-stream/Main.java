import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());      // how many numbers arrive
        int[] numbers = new int[n];                    // the numbers, in arrival order
        for (int i = 0; i < n; i++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
            numbers[i] = Integer.parseInt(st.nextToken());
        }

        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());   // the smaller half: biggest on top
        PriorityQueue<Integer> high = new PriorityQueue<>();                            // the bigger half: smallest on top
        StringBuilder medians = new StringBuilder();
        for (int number : numbers) {
            if (low.isEmpty() || number <= low.peek()) low.add(number);   // number belongs to the smaller half
            else high.add(number);                                        // number belongs to the bigger half
            // keep the sizes balanced: low may hold one more number than high, never fewer
            if (low.size() > high.size() + 1) high.add(low.poll());       // move the biggest of low into high
            else if (high.size() > low.size()) low.add(high.poll());      // move the smallest of high into low

            double median;
            if (low.size() > high.size()) median = low.peek();            // odd count: the top of low
            else median = ((long) low.peek() + high.peek()) / 2.0;        // even count: added as long to be safe; 2.0 keeps the .5
            if (medians.length() > 0) medians.append(' ');
            medians.append(String.format(Locale.US, "%.1f", median));     // Locale.US: always a dot, never a comma
        }
        System.out.println(medians);
    }
}
