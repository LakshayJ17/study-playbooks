import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long exp = sc.nextLong();

        // monsters[i][0] = power, monsters[i][1] = bonus (kept together)
        long[][] monsters = new long[n][2];
        for (int i = 0; i < n; i++) monsters[i][0] = sc.nextLong();
        for (int i = 0; i < n; i++) monsters[i][1] = sc.nextLong();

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
