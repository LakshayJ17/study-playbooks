import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        // value -> how many times it appears
        HashMap<Long, Integer> count = new HashMap<>();
        for (int i = 0; i < n; i++) {
            long x = a[i];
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
