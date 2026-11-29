import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        int maxValue = 0;
        for (int i = 0; i < n; i++) { a[i] = sc.nextInt(); maxValue = Math.max(maxValue, a[i]); }
        int budget = n / 2;

        // every XOR of these numbers is below M = 2^bits (next power of two above the max)
        int M = 1, bits = 0;
        while (M <= maxValue) { M *= 2; bits++; }

        // Shortcut: any XOR that can be made at all needs at most `bits` numbers.
        // So if the budget is at least `bits`, the budget never stops us: find every reachable XOR.
        if (budget >= bits) {
            HashSet<Integer> reachable = new HashSet<>();
            reachable.add(0);
            for (int v : a) {
                if (!reachable.contains(v)) {          // v adds new values only if it is not reachable yet
                    List<Integer> added = new ArrayList<>();
                    for (int x : reachable) added.add(x ^ v);
                    reachable.addAll(added);
                }
            }
            System.out.println(Collections.max(reachable));
            return;
        }

        int INF = n + 1;                       // "cannot be made"
        int[] minCount = new int[M];           // minCount[x] = fewest numbers whose XOR is x
        Arrays.fill(minCount, INF);
        minCount[0] = 0;                       // choosing nothing gives 0

        int[] next = new int[M];
        for (int v : a) {
            // skip v (keep old) or take v on top of x ^ v
            for (int x = 0; x < M; x++) next[x] = Math.min(minCount[x], minCount[x ^ v] + 1);
            int[] tmp = minCount; minCount = next; next = tmp;
        }

        int answer = 0;
        for (int x = M - 1; x >= 1; x--) {     // largest value first, at least one number
            if (minCount[x] <= budget) { answer = x; break; }
        }
        System.out.println(answer);
    }
}
