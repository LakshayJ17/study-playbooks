import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        // value -> how many times it appears
        HashMap<Long, Integer> count = new HashMap<>();
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            count.put(x, count.getOrDefault(x, 0) + 1);
        }

        int repeated = 0;   // different values that appear 2+ times
        int once = 0;       // values that appear exactly once
        for (int c : count.values()) {
            if (c > 1) repeated++;
            else once++;
        }
        System.out.println(repeated + " " + once);
    }
}
