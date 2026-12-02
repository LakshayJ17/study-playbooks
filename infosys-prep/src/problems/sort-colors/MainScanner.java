import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int[] numbers = new int[n];            // each number is 0, 1 or 2
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        // The four zones, kept true at every step:
        //   positions 0 .. low-1 are 0s, low .. mid-1 are 1s,
        //   mid .. high are not looked at yet, high+1 .. n-1 are 2s
        int low = 0, mid = 0, high = n - 1;
        while (mid <= high) {
            if (numbers[mid] == 0) {
                int saved = numbers[low];      // send the 0 to the end of the 0 zone
                numbers[low] = numbers[mid];
                numbers[mid] = saved;
                low++;
                mid++;
            } else if (numbers[mid] == 1) {
                mid++;                         // a 1 is already in the right zone
            } else {
                int saved = numbers[mid];      // send the 2 to the front of the 2 zone
                numbers[mid] = numbers[high];
                numbers[high] = saved;
                high--;                        // mid stays: the number that came from high is not checked yet
            }
        }

        StringBuilder output = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) output.append(' ');
            output.append(numbers[i]);
        }
        System.out.println(output);
    }
}
