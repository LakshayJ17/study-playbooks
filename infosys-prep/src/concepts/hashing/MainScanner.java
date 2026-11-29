import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        HashMap<Long, Integer> count = new HashMap<>(); // value -> how many times seen
        ArrayList<Long> order = new ArrayList<>();      // values in first-appearance order
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (!count.containsKey(x)) {
                count.put(x, 0);
                order.add(x);
            }
            count.put(x, count.get(x) + 1);
        }

        StringBuilder out = new StringBuilder();
        for (long x : order) out.append(x).append(' ').append(count.get(x)).append('\n');
        System.out.print(out);
    }
}
