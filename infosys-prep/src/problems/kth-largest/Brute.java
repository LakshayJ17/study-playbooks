// Brute force: find and remove the biggest number k - 1 times; the biggest left is the answer.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int k = sc.nextInt();                   // we want the k-th biggest
        ArrayList<Integer> numbers = new ArrayList<>();
        for (int i = 0; i < n; i++) numbers.add(sc.nextInt());

        for (int round = 0; round < k - 1; round++) {    // remove the biggest number, k - 1 times
            int biggest = 0;                   // position of the biggest number left
            for (int i = 1; i < numbers.size(); i++) {
                if (numbers.get(i) > numbers.get(biggest)) biggest = i;
            }
            numbers.remove(biggest);           // biggest is an int, so this removes by position
        }

        System.out.println(Collections.max(numbers));   // the biggest one left is the k-th biggest
    }
}
