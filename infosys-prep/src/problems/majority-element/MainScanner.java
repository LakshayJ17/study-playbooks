import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        HashMap<Integer, Integer> count = new HashMap<>();   // value -> how many times it appears
        for (int x : a) {
            count.put(x, count.getOrDefault(x, 0) + 1);
        }

        for (int x : count.keySet()) {
            if (count.get(x) > n / 2) {          // more than half: with n = 7, n / 2 = 3, so 4 or more
                System.out.println(x);
                return;                          // only one value can be more than half
            }
        }
        System.out.println(-1);
    }
}
