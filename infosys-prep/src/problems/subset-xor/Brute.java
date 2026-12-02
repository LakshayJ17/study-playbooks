// Brute force: try every subset with 1 to n / 2 numbers (take or skip each number)
import java.util.*;

public class Main {
    static int n, budget;                                // n = how many numbers; budget = at most this many picked
    static int[] numbers;

    // numbers[0..i-1] are decided: `picked` of them are taken, and their XOR is value
    static int bestXor(int i, int picked, int value) {
        if (i == n) return picked >= 1 ? value : 0;      // at least one number must be taken
        int answer = bestXor(i + 1, picked, value);      // skip numbers[i]
        if (picked < budget)                             // take numbers[i], if the budget allows
            answer = Math.max(answer, bestXor(i + 1, picked + 1, value ^ numbers[i]));
        return answer;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }
        budget = n / 2;
        System.out.println(bestXor(0, 0, 0));
    }
}
