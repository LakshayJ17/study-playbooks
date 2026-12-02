import java.util.*;

public class Main {
    // Another way: quickselect; split around a random pivot and keep only the side that holds position n - k.
    static void swap(int[] numbers, int i, int j) {
        int held = numbers[i];
        numbers[i] = numbers[j];
        numbers[j] = held;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int k = sc.nextInt();                   // we want the k-th biggest
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();

        Random random = new Random();
        int target = n - k;                  // in sorted order (smallest first) the answer would sit at position target
        int low = 0, high = n - 1;           // the answer is somewhere in positions low..high
        while (true) {
            int pivot = numbers[low + random.nextInt(high - low + 1)];
            // split positions low..high into three parts:
            //   < pivot: low .. equalStart-1,  == pivot: equalStart .. equalEnd,  > pivot: equalEnd+1 .. high
            int equalStart = low, i = low, equalEnd = high;
            while (i <= equalEnd) {
                if (numbers[i] < pivot) {
                    swap(numbers, equalStart, i);
                    equalStart++;
                    i++;
                } else if (numbers[i] > pivot) {
                    swap(numbers, i, equalEnd);
                    equalEnd--;
                } else {
                    i++;
                }
            }
            if (target < equalStart) high = equalStart - 1;     // the answer is among the smaller numbers
            else if (target > equalEnd) low = equalEnd + 1;     // the answer is among the bigger numbers
            else {                                              // position target holds a copy of the pivot
                System.out.println(pivot);
                return;
            }
        }
    }
}
