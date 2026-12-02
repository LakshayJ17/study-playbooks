import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        long[] numbers = new long[n];           // long: totals can reach 10^14
        for (int i = 0; i < n; i++) numbers[i] = sc.nextLong();

        long endingHere = numbers[0];   // best total of a block that ends at the current number
        long best = numbers[0];         // best total seen anywhere so far
        for (int i = 1; i < n; i++) {   // numbers[0] is already used, so start at the second number
            long number = numbers[i];
            // either extend the previous block or start a new block at this number
            endingHere = Math.max(number, endingHere + number);
            best = Math.max(best, endingHere);
        }
        System.out.println(best);
    }
}
