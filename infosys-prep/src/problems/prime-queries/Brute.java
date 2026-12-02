// Brute force: for each query, test every number from low to high by trying its divisors
import java.util.*;

public class Main {
    static boolean isPrime(int number) {
        if (number < 2) return false;                         // 0 and 1 are not prime
        for (long divisor = 2; divisor * divisor <= number; divisor++) {   // a divisor bigger than the square root pairs with one smaller than it
            if (number % divisor == 0) return false;          // divisor divides number, so number is not prime
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int queryCount = sc.nextInt();                        // how many queries
        int[][] queries = new int[queryCount][2];             // queries[i] = {low, high}
        for (int i = 0; i < queryCount; i++) {
            queries[i][0] = sc.nextInt();
            queries[i][1] = sc.nextInt();
        }

        StringBuilder answers = new StringBuilder();
        for (int[] query : queries) {
            int primesFound = 0;
            for (int number = query[0]; number <= query[1]; number++) {   // walk every number from low to high
                if (isPrime(number)) primesFound++;
            }
            answers.append(primesFound).append('\n');
        }
        System.out.print(answers);
    }
}
