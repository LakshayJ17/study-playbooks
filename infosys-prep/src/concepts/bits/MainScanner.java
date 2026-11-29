import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        StringBuilder out = new StringBuilder();
        long totalXor = 0;

        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            String binary = Long.toBinaryString(x);   // gives "101" for 5 (no "0b" in front)

            int ones = 0;                         // count set bits by switching off the lowest 1 each time
            long y = x;
            while (y > 0) {
                y &= y - 1;
                ones++;
            }

            boolean powerOfTwo = x > 0 && (x & (x - 1)) == 0;   // exactly one switch on (brackets matter in Java)
            out.append(x).append(' ').append(binary).append(' ').append(ones)
               .append(' ').append(powerOfTwo ? "YES" : "NO").append('\n');
            totalXor ^= x;                        // equal numbers cancel each other
        }
        out.append("XOR ").append(totalXor);
        System.out.println(out);
    }
}
