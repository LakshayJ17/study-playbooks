// Brute force: find and remove the biggest number k - 1 times; the biggest left is the answer.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        ArrayList<Integer> a = new ArrayList<>();
        for (int i = 0; i < n; i++) a.add(sc.nextInt());

        for (int r = 0; r < k - 1; r++) {      // remove the biggest number, k - 1 times
            int big = 0;                       // index of the biggest number left
            for (int i = 1; i < a.size(); i++) {
                if (a.get(i) > a.get(big)) big = i;
            }
            a.remove(big);                     // big is an int, so this removes by index
        }

        System.out.println(Collections.max(a));   // the biggest one left is the k-th biggest
    }
}
