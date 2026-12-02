import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());      // how many courses (numbered 0 .. n-1)
        int m = Integer.parseInt(st.nextToken());      // how many pairs
        List<List<Integer>> unlocks = new ArrayList<>();   // unlocks.get(course) = the courses that need it first
        for (int course = 0; course < n; course++) unlocks.add(new ArrayList<>());
        int[] missing = new int[n];                    // missing[course] = prerequisites not finished yet
        for (int pair = 0; pair < m; pair++) {
            st = new StringTokenizer(br.readLine());   // one pair per line
            int before = Integer.parseInt(st.nextToken());
            int after = Integer.parseInt(st.nextToken());   // finish 'before' first, then 'after'
            unlocks.get(before).add(after);
            missing[after]++;
        }

        // round 1: every course that needs nothing
        List<Integer> ready = new ArrayList<>();
        for (int course = 0; course < n; course++) if (missing[course] == 0) ready.add(course);
        List<Integer> order = new ArrayList<>();
        while (!ready.isEmpty()) {
            Collections.sort(ready);                   // inside one round, smaller numbers first
            List<Integer> nextReady = new ArrayList<>();
            for (int course : ready) {
                order.add(course);                     // finish this course
                for (int later : unlocks.get(course)) {    // 'later' needs this course
                    missing[later]--;                  // one of its prerequisites is now done
                    if (missing[later] == 0) nextReady.add(later);   // nothing missing: next round
                }
            }
            ready = nextReady;
        }

        if (order.size() == n) {
            StringBuilder line = new StringBuilder();
            for (int course : order) line.append(course).append(' ');
            System.out.println("Yes");
            System.out.println(line.toString().trim());
        } else {
            System.out.println("No");                  // the courses left out sit in a cycle, or wait for one
        }
    }
}
