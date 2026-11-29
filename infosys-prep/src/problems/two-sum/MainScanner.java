import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();

        // value -> how many times it appeared to the LEFT of the current card
        HashMap<Long, Integer> seen = new HashMap<>();
        long pairs = 0;   // can reach about 5 * 10^9, too big for int
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            long need = k - x;                          // the partner that x is looking for
            pairs += seen.getOrDefault(need, 0);        // every earlier copy of need makes one pair with x
            seen.put(x, seen.getOrDefault(x, 0) + 1);   // add x only now, so x never pairs with itself
        }
        System.out.println(pairs);
    }
}
