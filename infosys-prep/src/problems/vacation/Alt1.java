import java.util.*;

public class Main {
    // Another way: slide a window over the days themselves, keeping at most `cancels` busy days inside it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many days (numbered 1 to n)
        int m = sc.nextInt();                  // how many busy days are listed
        int cancels = sc.nextInt();            // how many busy days we may cancel (at most)
        int[] days = new int[m];               // the busy days, as given (any order, may repeat)
        for (int i = 0; i < m; i++) {
            days[i] = sc.nextInt();
        }

        boolean[] isBusy = new boolean[n + 1];   // isBusy[day] is true when that day is busy
        for (int day : days) isBusy[day] = true;  // a repeated day is simply marked again

        int best = 0;
        int left = 1;                             // the window is the days left .. right
        int used = 0;                             // cancellations needed inside the window
        for (int right = 1; right <= n; right++) {
            if (isBusy[right]) used++;            // this busy day must be cancelled to keep the run going
            while (used > cancels) {              // too many: drop days from the left until we are back within the limit
                if (isBusy[left]) used--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
    }
}
