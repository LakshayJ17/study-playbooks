import java.util.*;

public class Main {
    // Another way: slide a window over the days themselves, keeping at most k busy days inside it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        int k = sc.nextInt();
        int[] days = new int[m];
        for (int i = 0; i < m; i++) { days[i] = sc.nextInt(); }

        boolean[] isBusy = new boolean[n + 1];   // isBusy[d] is true when day d has an obligation
        for (int d : days) isBusy[d] = true;      // a repeated day is simply marked again

        int best = 0;
        int left = 1;                             // the window is the days left .. right
        int used = 0;                             // cancellations needed inside the window
        for (int right = 1; right <= n; right++) {
            if (isBusy[right]) used++;            // this busy day must be cancelled to keep the run going
            while (used > k) {                    // too many: drop days from the left until we are back to k
                if (isBusy[left]) used--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
    }
}
