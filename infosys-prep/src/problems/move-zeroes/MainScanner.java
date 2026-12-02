import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int write = 0;                         // the next position that should receive a non-zero number
        for (int i = 0; i < n; i++) {          // i reads every position from left to right
            if (numbers[i] != 0) {
                int waiting = numbers[write];  // swap: the 0 waiting at position write moves up to i,
                numbers[write] = numbers[i];   // and the non-zero moves down to position write
                numbers[i] = waiting;
                write++;                       // positions 0 .. write-1 now hold the non-zeros, in their old order
            }
        }

        StringBuilder output = new StringBuilder();   // build the whole line, then print once (fast)
        for (int number : numbers) {
            if (output.length() > 0) output.append(' ');
            output.append(number);
        }
        System.out.println(output);
    }
}
