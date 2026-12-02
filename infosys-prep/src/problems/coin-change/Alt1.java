import java.util.*;

public class Main {
    // Another way: breadth-first search from 0. Each coin is one hop; the first time we land on amount, the hops are the fewest coins.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) {
            coins[i] = sc.nextInt();
        }

        // fewest[value] = the fewest coins that make exactly value; -1 means "not reached yet"
        int[] fewest = new int[amount + 1];
        Arrays.fill(fewest, -1);
        fewest[0] = 0;
        ArrayDeque<Integer> queue = new ArrayDeque<>();   // values to grow from, in order of coins used
        queue.add(0);

        while (!queue.isEmpty()) {
            int value = queue.poll();
            for (int coin : coins) {
                long nextValue = (long) value + coin;     // add one more coin (long: a coin may be near 10^9)
                if (nextValue <= amount && fewest[(int) nextValue] == -1) {
                    // the first visit uses the fewest coins, because the queue goes level by level
                    fewest[(int) nextValue] = fewest[value] + 1;
                    queue.add((int) nextValue);
                }
            }
        }
        System.out.println(fewest[amount]);               // still -1 if the amount was never reached
    }
}
