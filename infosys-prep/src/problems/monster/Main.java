import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); long exp = (long) in.nval;

        // monsters[i][0] = power, monsters[i][1] = bonus (kept together)
        long[][] monsters = new long[n][2];
        for (int i = 0; i < n; i++) { in.nextToken(); monsters[i][0] = (long) in.nval; }
        for (int i = 0; i < n; i++) { in.nextToken(); monsters[i][1] = (long) in.nval; }

        // sort by power, weakest first
        Arrays.sort(monsters, (x, y) -> Long.compare(x[0], y[0]));

        int beaten = 0;
        for (long[] m : monsters) {
            long p = m[0], b = m[1];   // this monster's power and bonus
            if (exp < p) break;        // too weak for this one, so too weak for every stronger one
            exp += b;                  // win: collect the bonus
            beaten++;
        }
        System.out.println(beaten);
    }
}
