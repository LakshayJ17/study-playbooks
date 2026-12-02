// Brute force: try every subset with 1 to n / 2 numbers (take or skip each number)
import java.util.*;

public class Main {
    static int n, budget;
    static int[] a;

    // a[0..i-1] are decided: `picked` of them taken, their XOR is x
    static int bestXor(int i, int picked, int x) {
        if (i == n) return picked >= 1 ? x : 0;          // at least one number must be taken
        int answer = bestXor(i + 1, picked, x);          // skip a[i]
        if (picked < budget)                             // take a[i], if the budget allows
            answer = Math.max(answer, bestXor(i + 1, picked + 1, x ^ a[i]));
        return answer;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        budget = n / 2;
        System.out.println(bestXor(0, 0, 0));
    }
}
