import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;   // how many houses
        long[] orders = new long[n];             // > 0: the house buys that many bottles; < 0: it sells
        for (int i = 0; i < n; i++) {
            in.nextToken();
            orders[i] = (long) in.nval;
        }

        long carry = 0;   // bottles the houses so far still need (+) or have spare (-)
        long work = 0;    // total work so far; can reach about 2.5 * 10^12, too big for int
        for (long order : orders) {
            carry += order;
            work += Math.abs(carry);   // exactly this many bottles must cross the gap to the right of this house
        }
        System.out.println(work);
    }
}
