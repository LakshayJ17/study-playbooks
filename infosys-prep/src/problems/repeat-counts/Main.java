import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;                  // n = how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            numbers[i] = (long) in.nval;
        }

        // count: value -> how many times that value appears
        HashMap<Long, Integer> count = new HashMap<>();
        for (long number : numbers) {
            count.put(number, count.getOrDefault(number, 0) + 1);   // getOrDefault gives 0 the first time
        }

        int repeated = 0;   // different values that appear 2 or more times
        int once = 0;       // values that appear exactly once
        for (int times : count.values()) {      // one entry per DIFFERENT value
            if (times > 1) repeated++;
            else once++;
        }
        System.out.println(repeated + " " + once);
    }
}
