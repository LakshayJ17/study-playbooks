import java.util.*;

public class Main {
    // Another way: depth-first search. Visit each course's prerequisites first; meeting a course that is still "on the path" means a cycle.
    static List<List<Integer>> needs = new ArrayList<>();   // needs.get(course) = the prerequisites of this course
    static int[] state;    // 0 = not visited, 1 = on the current path, 2 = finished
    static int[] level;    // level[course] = the round in which the course can be taken

    static boolean visit(int course) {                     // returns false if a cycle is found
        state[course] = 1;
        int latest = 0;                                    // the latest round among this course's prerequisites
        for (int earlier : needs.get(course)) {
            if (state[earlier] == 1) return false;         // still on the current path: we walked in a circle
            if (state[earlier] == 0 && !visit(earlier)) return false;
            latest = Math.max(latest, level[earlier]);
        }
        level[course] = latest + 1;                        // one round after its latest prerequisite
        state[course] = 2;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        for (int course = 0; course < n; course++) needs.add(new ArrayList<>());
        for (int pair = 0; pair < m; pair++) {
            int before = sc.nextInt(), after = sc.nextInt();
            needs.get(after).add(before);                  // 'before' must come before 'after'
        }
        state = new int[n];
        level = new int[n];
        for (int course = 0; course < n; course++) {
            if (state[course] == 0 && !visit(course)) {
                System.out.println("No");
                return;
            }
        }

        Integer[] order = new Integer[n];
        for (int course = 0; course < n; course++) order[course] = course;
        // round by round, smaller numbers first
        Arrays.sort(order, (first, second) -> level[first] != level[second] ? level[first] - level[second] : first - second);
        StringBuilder line = new StringBuilder();
        for (int course : order) line.append(course).append(' ');
        System.out.println("Yes");
        System.out.println(line.toString().trim());
    }
}
