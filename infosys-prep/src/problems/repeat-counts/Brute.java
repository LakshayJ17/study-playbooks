// Brute force: for each new value, scan the whole list to count its copies
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // n = how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        int repeated = 0;   // different values that appear 2 or more times
        int once = 0;       // values that appear exactly once
        for (int i = 0; i < n; i++) {
            long value = numbers[i];
            boolean seenBefore = false;
            for (int j = 0; j < i; j++) {         // did this value already appear to the left?
                if (numbers[j] == value) { seenBefore = true; break; }
            }
            if (seenBefore) continue;             // this value was counted at its first copy
            int copies = 0;
            for (int j = 0; j < n; j++) {         // count every copy of the value
                if (numbers[j] == value) copies++;
            }
            if (copies > 1) repeated++;
            else once++;
        }
        System.out.println(repeated + " " + once);
    }
}
