import java.util.*;

public class Main {
    // Another way: give each number a key (its digits repeated to a fixed length) and sort the keys biggest first.
    static String key(String x, int L) {   // "3" -> "3333", "30" -> "3030" when L = 4
        StringBuilder sb = new StringBuilder();
        while (sb.length() < L) sb.append(x);
        return sb.substring(0, L);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] nums = new String[n];
        int longest = 0;
        for (int i = 0; i < n; i++) {
            nums[i] = sc.next();                       // keep them as strings
            longest = Math.max(longest, nums[i].length());
        }
        int L = 2 * longest;   // long enough to see any difference between two numbers

        String[][] pairs = new String[n][];            // pairs[i] = { key, number }
        for (int i = 0; i < n; i++) pairs[i] = new String[] { key(nums[i], L), nums[i] };
        Arrays.sort(pairs, (p, q) -> q[0].compareTo(p[0]));   // biggest key first

        StringBuilder result = new StringBuilder();
        for (String[] p : pairs) result.append(p[1]);

        if (result.charAt(0) == '0') System.out.println("0");   // every number was 0
        else System.out.println(result);
    }
}
