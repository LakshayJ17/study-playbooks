import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static String next() throws IOException {   // the next word of the input, whatever line it is on
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());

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
