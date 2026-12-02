// Brute force: try speeds 1, 2, 3, ... until the hours needed fit.
import java.util.*;

public class Main {
    // every chapter takes (its pages / speed) hours, rounded up
    static long hoursNeeded(long[] pages, long speed) {
        long total = 0;              // can reach 10^5 x 10^9, so it must be long
        for (long chapter : pages) {
            total += (chapter + speed - 1) / speed;
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many chapters
        long hours = sc.nextLong();            // the hours she has
        long[] pages = new long[n];
        for (int i = 0; i < n; i++) pages[i] = sc.nextLong();

        long speed = 1;
        while (hoursNeeded(pages, speed) > hours) speed++;   // try speeds 1, 2, 3, ... until one fits
        System.out.println(speed);
    }
}
