import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());        // how many coin values
        int amount = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] coins = new int[n];                        // the coin values (each can be used any number of times)
        for (int i = 0; i < n; i++) {
            coins[i] = Integer.parseInt(st.nextToken());
        }

        final int TOO_MANY = amount + 1;      // more coins than any real answer needs: "cannot make it (yet)"
        int[] fewest = new int[amount + 1];   // fewest[value] = the fewest coins that make exactly value
        Arrays.fill(fewest, TOO_MANY);
        fewest[0] = 0;                        // zero coins make zero

        for (int value = 1; value <= amount; value++) {
            for (int coin : coins) {
                // if this coin is the last one, we first had to make value - coin
                if (coin <= value && fewest[value - coin] + 1 < fewest[value]) {
                    fewest[value] = fewest[value - coin] + 1;
                }
            }
        }
        System.out.println(fewest[amount] == TOO_MANY ? -1 : fewest[amount]);
    }
}
