// Brute force: AND together every number from low to high, one by one
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long low = sc.nextLong();
        long high = sc.nextLong();

        long answer = low;
        long number = low + 1;                    // long, so number + 1 cannot overflow near 2^31
        while (number <= high && answer != 0) {   // once answer is 0, AND can never switch a bit back on
            answer &= number;
            number++;
        }
        System.out.println(answer);
    }
}
