import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); int m = (int) in.nval;
        in.nextToken(); int k = (int) in.nval;
        int[] days = new int[m];
        for (int i = 0; i < m; i++) { in.nextToken(); days[i] = (int) in.nval; }

        // busy days, sorted, each day only once
        Arrays.sort(days);
        List<Integer> busy = new ArrayList<>();
        for (int d : days) if (busy.isEmpty() || busy.get(busy.size() - 1) != d) busy.add(d);

        // we can cancel every obligation: the whole range is free
        if (k >= busy.size()) { System.out.println(n); return; }

        // fences: day 0 and day n+1 act like walls at both ends
        int[] fence = new int[busy.size() + 2];
        fence[0] = 0;
        for (int i = 0; i < busy.size(); i++) fence[i + 1] = busy.get(i);
        fence[fence.length - 1] = n + 1;

        int best = 0;
        // cancelling the k obligations between fence[i] and fence[i+k+1]
        for (int i = 0; i + k + 1 < fence.length; i++) {
            int free = fence[i + k + 1] - fence[i] - 1;   // days strictly between the two walls
            best = Math.max(best, free);
        }
        System.out.println(best);
    }
}
