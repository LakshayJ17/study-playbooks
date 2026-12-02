import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());        // how many gifts
        int k = Integer.parseInt(st.nextToken());        // how many boxes
        st = new StringTokenizer(br.readLine());
        long[] types = new long[n];              // types[i] = the type of gift i (a number up to 10^9)
        for (int i = 0; i < n; i++) {
            types[i] = Long.parseLong(st.nextToken());
        }

        if (k > n) { System.out.println(-1); return; }   // k boxes cannot all get a gift

        // give each type a small id 0..n-1, so it can be a position in the 'seen' array
        Map<Long, Integer> idOf = new HashMap<>();
        int[] gifts = new int[n];
        for (int i = 0; i < n; i++) gifts[i] = idOf.computeIfAbsent(types[i], type -> idOf.size());

        // most[used][i] = the best total worth for the first i gifts packed into 'used' boxes (-1 = impossible)
        int[][] most = new int[k + 1][n + 1];
        for (int[] row : most) Arrays.fill(row, -1);
        most[0][0] = 0;                          // no gifts in no boxes: worth 0

        for (int used = 1; used <= k; used++) {
            for (int i = used; i <= n; i++) {
                boolean[] seen = new boolean[n]; // seen[id] = true once that type is inside the last box
                int distinct = 0;                // how many different types the last box holds
                int best = -1;
                for (int j = i - 1; j >= used - 1; j--) {      // the last box starts at gift j; grow it to the left
                    if (!seen[gifts[j]]) {
                        seen[gifts[j]] = true;
                        distinct++;              // a new type for this box
                    }
                    if (most[used - 1][j] >= 0) best = Math.max(best, most[used - 1][j] + distinct);
                }
                most[used][i] = best;
            }
        }
        System.out.println(most[k][n]);
    }
}
