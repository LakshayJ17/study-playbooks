import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long L = sc.nextLong();
        long R = sc.nextLong();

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
