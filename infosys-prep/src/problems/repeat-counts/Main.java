import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;

        // value -> how many times it appears
        HashMap<Long, Integer> count = new HashMap<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            long x = (long) in.nval;
            count.put(x, count.getOrDefault(x, 0) + 1);
        }

        int repeated = 0;   // different values that appear 2+ times
        int once = 0;       // values that appear exactly once
        for (int c : count.values()) {
            if (c > 1) repeated++;
            else once++;
        }
        System.out.println(repeated + " " + once);
    }
}
