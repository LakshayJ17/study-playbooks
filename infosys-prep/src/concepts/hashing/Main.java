import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());   // how many numbers
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
            // Long.parseLong keeps every digit (StreamTokenizer would read a double and round big values)
            nums[i] = Long.parseLong(st.nextToken());
        }

        HashMap<Long, Integer> count = new HashMap<>();   // value -> how many times we have seen it so far
        ArrayList<Long> order = new ArrayList<>();        // each value once, in the order it first appeared
        for (long num : nums) {
            if (!count.containsKey(num)) {     // first time we meet this value
                count.put(num, 0);
                order.add(num);
            }
            count.put(num, count.get(num) + 1);   // every number, new or not, adds 1 to its own count
        }

        StringBuilder output = new StringBuilder();
        for (long num : order) {
            output.append(num).append(' ').append(count.get(num)).append('\n');
        }
        System.out.print(output);
    }
}
