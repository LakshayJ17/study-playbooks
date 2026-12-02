import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }

        long carry = 0;   // net bottles the houses so far still need (+) or have extra (-)
        long work = 0;
        for (int i = 0; i < n; i++) {
            long x = a[i];
            carry += x;
            work += Math.abs(carry);   // this many bottles must cross the gap to the right
        }
        System.out.println(work);
    }
}
