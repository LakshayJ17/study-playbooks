import java.util.*;

public class Main {
    // Another way: binary search on the window size; check each size with a window of that fixed size.

    // the start of the leftmost window of this size that covers target, or -1 if there is none
    static int firstWindow(String text, String target, int size) {
        int[] wanted = new int[128];             // wanted[letter] = how many more copies the window still needs
        for (char letter : target.toCharArray()) wanted[letter]++;
        int missing = target.length();
        for (int right = 0; right < text.length(); right++) {
            char letter = text.charAt(right);    // comes in
            if (wanted[letter] > 0) missing--;
            wanted[letter]--;
            if (right >= size) {                 // keep exactly `size` letters: text[right - size] leaves
                char leaving = text.charAt(right - size);
                wanted[leaving]++;
                if (wanted[leaving] > 0) missing++;
            }
            if (right >= size - 1 && missing == 0) return right - size + 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.next();
        String target = sc.next();

        // if a window of some size works, every bigger size works too, so binary search the smallest size
        int low = target.length(), high = text.length();
        if (low > high || firstWindow(text, target, high) == -1) {
            System.out.println(-1);
            return;
        }
        while (low < high) {
            int mid = (low + high) / 2;
            if (firstWindow(text, target, mid) != -1) high = mid;   // mid is enough: the answer is mid or smaller
            else low = mid + 1;                                     // mid is too short
        }
        int start = firstWindow(text, target, low);
        System.out.println(text.substring(start, start + low));
    }
}
