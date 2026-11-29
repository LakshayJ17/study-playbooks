import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());   // the smaller half: biggest on top
        PriorityQueue<Integer> high = new PriorityQueue<>();                            // the bigger half: smallest on top
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < n; t++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // the numbers may be on the next line
            int x = Integer.parseInt(st.nextToken());
            if (low.isEmpty() || x <= low.peek()) low.add(x);   // x belongs to the smaller half
            else high.add(x);                                   // x belongs to the bigger half
            // keep the sizes balanced: low may hold one more number than high, never fewer
            if (low.size() > high.size() + 1) high.add(low.poll());
            else if (high.size() > low.size()) low.add(high.poll());

            double median;
            if (low.size() > high.size()) median = low.peek();                   // odd count: the top of low
            else median = ((long) low.peek() + high.peek()) / 2.0;               // even count: long, the sum can pass 2^31
            if (t > 0) out.append(' ');
            out.append(String.format(Locale.US, "%.1f", median));              // Locale.US: always a dot, never a comma
        }
        System.out.println(out);
    }
}
