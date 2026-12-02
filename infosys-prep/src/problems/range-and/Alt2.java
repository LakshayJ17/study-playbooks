import java.util.*;

public class Main {
    // Another way: decide each bit on its own. A bit survives only if it is 1 in low
    // and stays 1 all the way up to high.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long low = sc.nextLong();
        long high = sc.nextLong();

        long answer = 0;
        for (int position = 31; position >= 0; position--) {   // bit positions 31 down to 0
            long bit = 1L << position;                         // the value of this bit: 2^position
            if ((low & bit) != 0) {
                // counting up from low, this bit stays 1 until blockEnd (low with every lower bit set to 1)
                long blockEnd = low | (bit - 1);
                if (high <= blockEnd) answer |= bit;          // the whole range sits inside that block
            }
        }
        System.out.println(answer);
    }
}
