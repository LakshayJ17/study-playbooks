import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();

        HashMap<Integer, Integer> count = new HashMap<>();   // count[value] = how many times the value appears
        for (int number : numbers) {
            count.put(number, count.getOrDefault(number, 0) + 1);
        }

        int answer = -1;                         // -1 means "no majority" (numbers are never negative)
        for (int value : count.keySet()) {
            if (count.get(value) > n / 2) {      // more than half: with n = 7, n / 2 = 3, so 4 or more
                answer = value;
                break;                           // only one value can be more than half
            }
        }
        System.out.println(answer);
    }
}
