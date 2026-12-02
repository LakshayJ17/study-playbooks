// Brute force: in every round, scan all courses and take those whose prerequisites were all taken earlier.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        List<List<Integer>> needs = new ArrayList<>();   // needs.get(course) = the courses that must come before it
        for (int course = 0; course < n; course++) needs.add(new ArrayList<>());
        for (int pair = 0; pair < m; pair++) {
            int before = sc.nextInt(), after = sc.nextInt();
            needs.get(after).add(before);
        }

        boolean[] taken = new boolean[n];                // taken[course] = the course is already in the order
        List<Integer> order = new ArrayList<>();
        while (order.size() < n) {
            // this round: take every course whose prerequisites were all taken in earlier rounds
            List<Integer> thisRound = new ArrayList<>();
            for (int course = 0; course < n; course++) {
                if (taken[course]) continue;
                boolean allDone = true;
                for (int earlier : needs.get(course)) if (!taken[earlier]) allDone = false;
                if (allDone) thisRound.add(course);
            }
            if (thisRound.isEmpty()) {
                System.out.println("No");                // nobody can start: the rest wait on a cycle
                return;
            }
            for (int course : thisRound) taken[course] = true;   // mark them only after the scan
            order.addAll(thisRound);
        }

        StringBuilder line = new StringBuilder();
        for (int course : order) line.append(course).append(' ');
        System.out.println("Yes");
        System.out.println(line.toString().trim());
    }
}
