import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many positions
        int[] maxJump = new int[n];             // maxJump[i] = the longest jump allowed from position i
        for (int i = 0; i < n; i++) maxJump[i] = sc.nextInt();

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
