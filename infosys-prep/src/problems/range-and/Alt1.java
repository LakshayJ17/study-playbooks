import java.util.*;

public class Main {
    // Another way: R & (R - 1) switches off the lowest 1 bit of R. Keep doing it while R is still bigger than L.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long L = sc.nextLong();
        long R = sc.nextLong();

        // while R > L, the range holds R - 1, so the lowest 1 bit of R cannot survive the AND
        while (R > L) {
            R &= R - 1;
        }
        System.out.println(R);
    }
}
