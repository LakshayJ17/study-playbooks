import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());

        HashMap<Long, Integer> count = new HashMap<>(); // value -> how many times seen
        ArrayList<Long> order = new ArrayList<>();      // values in first-appearance order
        for (int i = 0; i < n; i++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            // Long.parseLong keeps every digit (StreamTokenizer would read a double and round big values)
            long x = Long.parseLong(st.nextToken());
            if (!count.containsKey(x)) {
                count.put(x, 0);
                order.add(x);
            }
            count.put(x, count.get(x) + 1);
        }

        StringBuilder out = new StringBuilder();
        for (long x : order) out.append(x).append(' ').append(count.get(x)).append('\n');
        System.out.print(out);
    }
}
