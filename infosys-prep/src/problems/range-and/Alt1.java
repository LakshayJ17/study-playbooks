import java.util.*;

public class Main {
    // Another way: high & (high - 1) switches off the lowest 1 bit of high.
    // Keep doing it while high is still bigger than low.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long low = sc.nextLong();
        long high = sc.nextLong();

        // while high > low, the range holds high - 1, so the lowest 1 bit of high cannot survive the AND
        while (high > low) {
            high &= high - 1;
        }
        System.out.println(high);
    }
}
