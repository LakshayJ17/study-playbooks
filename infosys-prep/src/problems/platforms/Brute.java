// Brute force: for each train, count the trains standing at the station when it arrives
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n], dep = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        for (int i = 0; i < n; i++) dep[i] = sc.nextInt();

        int best = 0;
        for (int i = 0; i < n; i++) {             // look at the moment train i arrives
            int platforms = 0;
            for (int j = 0; j < n; j++) {         // is train j at the station at time arr[i]?
                if (arr[j] <= arr[i] && arr[i] <= dep[j]) platforms++;
            }
            best = Math.max(best, platforms);     // the busiest arrival moment so far
        }
        System.out.println(best);
    }
}
