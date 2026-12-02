// Brute force: in every round, scan all courses and take those whose prerequisites were all taken earlier.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        List<List<Integer>> pre = new ArrayList<>();     // pre.get(v) = the courses that must come before v
        for (int v = 0; v < n; v++) pre.add(new ArrayList<>());
        for (int e = 0; e < m; e++) {
            int u = sc.nextInt(), v = sc.nextInt();
            pre.get(v).add(u);
        }

        boolean[] taken = new boolean[n];                // taken[v] = v is already in the order
        List<Integer> order = new ArrayList<>();
        while (order.size() < n) {
            // this round: scan every course; take it if all its prerequisites were taken in earlier rounds
            List<Integer> now = new ArrayList<>();
            for (int v = 0; v < n; v++) {
                if (taken[v]) continue;
                boolean allDone = true;
                for (int u : pre.get(v)) if (!taken[u]) allDone = false;
                if (allDone) now.add(v);
            }
            if (now.isEmpty()) {
                System.out.println("No");                // nobody can start: the rest wait on a cycle
                return;
            }
            for (int v : now) taken[v] = true;           // mark them only after the scan
            order.addAll(now);
        }

        StringBuilder sb = new StringBuilder();
        for (int v : order) sb.append(v).append(' ');
        System.out.println("Yes");
        System.out.println(sb.toString().trim());
    }
}
