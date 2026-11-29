import java.util.*;

public class Main {
    // Another way: decide each bit on its own. A bit survives only if it is 1 in L and stays 1 all the way up to R.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long L = sc.nextLong();
        long R = sc.nextLong();

        long ans = 0;
        for (int b = 31; b >= 0; b--) {          // bits 31 down to 0
            long bit = 1L << b;                  // 2^b
            if ((L & bit) != 0) {
                // counting up from L, this bit stays 1 until blockEnd (L with every lower bit set to 1)
                long blockEnd = L | (bit - 1);
                if (R <= blockEnd) ans |= bit;  // the whole range sits inside that block
            }
        }
        System.out.println(ans);
    }
}
