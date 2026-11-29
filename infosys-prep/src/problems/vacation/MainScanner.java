import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        int k = sc.nextInt();
        int[] days = new int[m];
        for (int i = 0; i < m; i++) { days[i] = sc.nextInt(); }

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
