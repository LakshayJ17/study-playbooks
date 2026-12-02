import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long low = Long.parseLong(st.nextToken());    // the range: every number from low to high
        long high = Long.parseLong(st.nextToken());   // long, because high can be 2^31 - 1, right at the int limit

        int shift = 0;                       // how many binary digits we have chopped off
        // chop the last binary digit off both numbers until they become equal
        while (low < high) {
            low >>= 1;                       // >> 1 drops the last binary digit: 5 = 101 becomes 2 = 10
            high >>= 1;
            shift++;
        }

        // what is left is the part low and high share; put the chopped digits back as zeros
        System.out.println(low << shift);
    }
}
