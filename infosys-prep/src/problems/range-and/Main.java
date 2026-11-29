import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long L = Long.parseLong(st.nextToken());
        long R = Long.parseLong(st.nextToken());

        int shift = 0;
        // chop the last bit off both numbers until they become equal
        while (L < R) {
            L >>= 1;
            R >>= 1;
            shift++;
        }

        // what is left is the common prefix; pad it back with zeros
        System.out.println(L << shift);
    }
}
