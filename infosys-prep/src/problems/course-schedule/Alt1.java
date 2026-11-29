import java.util.*;

public class Main {
    // Another way: DFS colouring. Visit each course's prerequisites first; meeting a course that is still "on the path" means a cycle.
    static List<List<Integer>> pre = new ArrayList<>();   // pre.get(v) = the prerequisites of course v
    static int[] colour;   // 0 = not visited, 1 = on the current path, 2 = finished
    static int[] level;    // level[v] = the round in which v can be taken

    static boolean visit(int v) {                          // returns false if a cycle is found
        colour[v] = 1;
        int best = 0;                                      // the latest round among v's prerequisites
        for (int u : pre.get(v)) {
            if (colour[u] == 1) return false;              // u is still on the current path: we walked in a circle
            if (colour[u] == 0 && !visit(u)) return false;
            best = Math.max(best, level[u]);
        }
        level[v] = best + 1;                               // v comes one round after its latest prerequisite
        colour[v] = 2;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        for (int v = 0; v < n; v++) pre.add(new ArrayList<>());
        for (int e = 0; e < m; e++) {
            int u = sc.nextInt(), v = sc.nextInt();
            pre.get(v).add(u);                             // u must come before v
        }
        colour = new int[n];
        level = new int[n];
        for (int v = 0; v < n; v++) {
            if (colour[v] == 0 && !visit(v)) {
                System.out.println("No");
                return;
            }
        }

        Integer[] order = new Integer[n];
        for (int v = 0; v < n; v++) order[v] = v;
        // round by round, smaller numbers first
        Arrays.sort(order, (x, y) -> level[x] != level[y] ? level[x] - level[y] : x - y);
        StringBuilder sb = new StringBuilder("Yes\n");
        for (int t = 0; t < n; t++) sb.append(t > 0 ? " " : "").append(order[t]);
        System.out.println(sb);
    }
}
