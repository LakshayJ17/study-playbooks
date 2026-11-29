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

        ArrayList<Integer> leaders = new ArrayList<>();
        leaders.add(a[n - 1]);            // the last number has nothing to its right, so it is always a leader
        int best = a[n - 1];              // the biggest number to the right of place i (so far)
        for (int i = n - 2; i >= 0; i--) {        // walk from the second-last place down to place 0
            if (a[i] > best) {                    // bigger than everything to its right: a leader
                leaders.add(a[i]);
                best = a[i];                      // it is also the new biggest for the places further left
            }
        }

        Collections.reverse(leaders);     // we found them right to left; print them in the array's order
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < leaders.size(); j++) {
            if (j > 0) out.append(' ');
            out.append(leaders.get(j));
        }
        System.out.println(out);
    }
}
