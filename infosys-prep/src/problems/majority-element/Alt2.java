import java.util.*;

public class Main {
    // Another way: sort; a value filling more than half the list must cover the middle position n / 2. Then check it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();
        Arrays.sort(numbers);                   // equal values now sit side by side

        int candidate = numbers[n / 2];         // the only value that can be more than half
        int total = 0;
        for (int number : numbers) {
            if (number == candidate) total++;
        }
        System.out.println(total > n / 2 ? candidate : -1);
    }
}
