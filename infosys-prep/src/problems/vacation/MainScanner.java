import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many days (numbered 1 to n)
        int m = sc.nextInt();                  // how many busy days are listed
        int cancels = sc.nextInt();            // how many busy days we may cancel (at most)
        int[] days = new int[m];               // the busy days, as given (any order, may repeat)
        for (int i = 0; i < m; i++) {
            days[i] = sc.nextInt();
        }

        // busy days, sorted, each day only once
        Arrays.sort(days);
        List<Integer> busy = new ArrayList<>();
        for (int day : days) {
            if (busy.isEmpty() || busy.get(busy.size() - 1) != day) busy.add(day);
        }

        // we can cancel every busy day: all n days are free
        if (cancels >= busy.size()) { System.out.println(n); return; }

        // walls: day 0 and day n + 1 act like extra busy days at both ends
        int[] walls = new int[busy.size() + 2];
        walls[0] = 0;
        for (int i = 0; i < busy.size(); i++) walls[i + 1] = busy.get(i);
        walls[walls.length - 1] = n + 1;

        int best = 0;
        // cancel the `cancels` busy days just after walls[i]; the next wall left standing is walls[i + cancels + 1]
        for (int i = 0; i + cancels + 1 < walls.length; i++) {
            int free = walls[i + cancels + 1] - walls[i] - 1;   // days strictly between the two walls
            best = Math.max(best, free);
        }
        System.out.println(best);
    }
}
