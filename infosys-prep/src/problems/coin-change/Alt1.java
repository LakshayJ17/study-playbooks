import java.util.*;

public class Main {
    // Another way: breadth-first search from 0. Each coin is one hop; the first time we land on amount, the hops are the fewest coins.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) { coins[i] = sc.nextInt(); }

        // dist[x] = fewest coins to make exactly x; -1 means "not reached yet"
        int[] dist = new int[amount + 1];
        Arrays.fill(dist, -1);
        dist[0] = 0;
        ArrayDeque<Integer> queue = new ArrayDeque<>();   // amounts to grow from, in order of coins used
        queue.add(0);

        while (!queue.isEmpty()) {
            int x = queue.poll();
            for (int c : coins) {
                long y = (long) x + c;                    // add one more coin (long: a coin may be near 10^9)
                if (y <= amount && dist[(int) y] == -1) {
                    dist[(int) y] = dist[x] + 1;          // first visit = fewest coins, since the queue goes level by level
                    queue.add((int) y);
                }
            }
        }
        System.out.println(dist[amount]);                 // still -1 if amount was never reached
    }
}
