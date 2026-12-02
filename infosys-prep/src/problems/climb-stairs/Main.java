import java.io.*;

public class Main {
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());   // n = how many steps the staircase has

        // ways[i] = the number of ways to reach step i
        // (n + 2 cells, so that ways[2] exists even when n = 1)
        long[] ways = new long[n + 2];
        ways[1] = 1;                     // step 1: only "1"
        ways[2] = 2;                     // step 2: "1+1" or "2"

        for (int i = 3; i <= n; i++) {
            // the last move was a 1-step (from step i - 1) or a 2-step (from step i - 2)
            ways[i] = (ways[i - 1] + ways[i - 2]) % MOD;
        }

        System.out.println(ways[n]);
    }
}
