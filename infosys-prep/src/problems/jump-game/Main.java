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
        int n = Integer.parseInt(next());       // how many positions
        int[] maxJump = new int[n];             // maxJump[i] = the longest jump allowed from position i
        for (int i = 0; i < n; i++) maxJump[i] = Integer.parseInt(next());

        int jumps = 0;         // jumps taken so far
        int end = 0;           // the farthest position we can reach with `jumps` jumps
        int far = 0;           // the farthest position we can reach with one jump more
        boolean stuck = false;
        for (int i = 0; i < n - 1; i++) {       // we never need to jump from the last position
            far = Math.max(far, i + maxJump[i]);   // from position i we can land anywhere up to i + maxJump[i]
            if (i == end) {                     // we have looked at every position reachable with `jumps` jumps
                if (far <= i) {                 // and none of them gets us past i: we are stuck
                    stuck = true;
                    break;
                }
                jumps++;                        // one more jump ...
                end = far;                      // ... reaches every position up to far
                if (end >= n - 1) break;        // the last position is now within reach
            }
        }

        System.out.println(stuck ? -1 : jumps);
    }
}
